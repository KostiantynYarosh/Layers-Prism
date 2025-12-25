package main

import (
	"context"
	"log"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/jackc/pgx/v5/pgxpool"
	"github.com/joho/godotenv"
)

type Product struct {
	Slug         string   `json:"slug"`
	Name         string   `json:"name"`
	Description  string   `json:"description"`
	PriceUSD     float64  `json:"price_usd"`
	PriceUAH     float64  `json:"price_uah"`
	CollectionID string   `json:"collection_id"`
	Images       []string `json:"images"`
	SideImages   []string `json:"side_images"`
	StockS       int      `json:"stock_s"`
	StockM       int      `json:"stock_m"`
	StockL       int      `json:"stock_l"`
	StockXL      int      `json:"stock_xl"`
}

type CartItem struct {
	ID          string  `json:"id"`
	ProductID   string  `json:"product_id"`
	ProductName string  `json:"product_name"`
	ProductSlug string  `json:"product_slug"`
	Size        string  `json:"size"`
	Quantity    int     `json:"quantity"`
	PriceUSD    float64 `json:"price_usd"`
	PriceUAH    float64 `json:"price_uah"`
	Image       *string `json:"image"`
}

type Order struct {
	ID             string      `json:"id"`
	Status         string      `json:"status"`
	TotalUSD       float64     `json:"total_usd"`
	TotalUAH       float64     `json:"total_uah"`
	CustomerName   string      `json:"customer_name"`
	CustomerPhone  string      `json:"customer_phone"`
	CustomerEmail  *string     `json:"customer_email"`
	DeliveryMethod string      `json:"delivery_method"`
	City           *string     `json:"city"`
	Warehouse      *string     `json:"warehouse"`
	Items          []OrderItem `json:"items"`
}

type OrderItem struct {
	ProductName string  `json:"product_name"`
	Size        string  `json:"size"`
	Quantity    int     `json:"quantity"`
	PriceUSD    float64 `json:"price_usd"`
	PriceUAH    float64 `json:"price_uah"`
}

type AddToCartRequest struct {
	ProductID string `json:"product_id" binding:"required"`
	Size      string `json:"size" binding:"required"`
	Quantity  int    `json:"quantity"`
}

type CreateOrderRequest struct {
	CustomerName   string  `json:"customer_name" binding:"required"`
	CustomerPhone  string  `json:"customer_phone" binding:"required"`
	CustomerEmail  *string `json:"customer_email"`
	DeliveryMethod string  `json:"delivery_method" binding:"required"`
	City           *string `json:"city"`
	Warehouse      *string `json:"warehouse"`
}

type Handler struct {
	db *pgxpool.Pool
}

func (h *Handler) GetProducts(c *gin.Context) {
	rows, err := h.db.Query(c.Request.Context(),
		`SELECT slug, name, description, price_usd, price_uah, 
		 collection_id, images, side_images, stock_s, stock_m, stock_l, stock_xl
		 FROM products WHERE is_featured = true`)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	defer rows.Close()

	var products []Product
	for rows.Next() {
		var p Product
		err := rows.Scan(&p.Slug, &p.Name, &p.Description, &p.PriceUSD, &p.PriceUAH,
			&p.CollectionID, &p.Images, &p.SideImages, &p.StockS, &p.StockM, &p.StockL, &p.StockXL)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
		products = append(products, p)
	}

	c.JSON(http.StatusOK, products)
}

func (h *Handler) GetProduct(c *gin.Context) {
	slug := c.Param("slug")

	var p Product
	err := h.db.QueryRow(c.Request.Context(),
		`SELECT slug, name, description, price_usd, price_uah, 
		 collection_id, images, side_images, stock_s, stock_m, stock_l, stock_xl
		 FROM products WHERE slug = $1`, slug).Scan(
		&p.Slug, &p.Name, &p.Description, &p.PriceUSD, &p.PriceUAH,
		&p.CollectionID, &p.Images, &p.SideImages, &p.StockS, &p.StockM, &p.StockL, &p.StockXL)
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "product not found"})
		return
	}

	c.JSON(http.StatusOK, p)
}

func (h *Handler) GetCollections(c *gin.Context) {
	rows, err := h.db.Query(c.Request.Context(),
		`SELECT c.slug, p.slug, p.name, p.description, p.price_usd, p.price_uah,
		 p.collection_id, p.images, p.side_images, p.stock_s, p.stock_m, p.stock_l, p.stock_xl
		 FROM collections c
		 LEFT JOIN products p ON c.id = p.collection_id
		 WHERE p.is_featured = true
		 ORDER BY c.created_at DESC, p.name`)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	defer rows.Close()

	result := make(map[string][]Product)
	for rows.Next() {
		var collectionSlug string
		var p Product

		err := rows.Scan(&collectionSlug, &p.Slug, &p.Name, &p.Description, &p.PriceUSD, &p.PriceUAH,
			&p.CollectionID, &p.Images, &p.SideImages, &p.StockS, &p.StockM, &p.StockL, &p.StockXL)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
		result[collectionSlug] = append(result[collectionSlug], p)
	}

	c.JSON(http.StatusOK, result)
}

func (h *Handler) GetCart(c *gin.Context) {
	sessionID := c.GetHeader("X-Session-ID")
	if sessionID == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "session_id required"})
		return
	}

	rows, err := h.db.Query(c.Request.Context(),
		`SELECT ci.id, ci.product_id, p.name, p.slug, ci.size, ci.quantity, 
		 p.price_usd, p.price_uah, p.images[1]
		 FROM cart_items ci
		 JOIN carts ca ON ci.cart_id = ca.id
		 JOIN products p ON ci.product_id = p.id
		 WHERE ca.session_id = $1`, sessionID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	defer rows.Close()

	var items []CartItem
	for rows.Next() {
		var item CartItem
		err := rows.Scan(&item.ID, &item.ProductID, &item.ProductName, &item.ProductSlug,
			&item.Size, &item.Quantity, &item.PriceUSD, &item.PriceUAH, &item.Image)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
		items = append(items, item)
	}

	c.JSON(http.StatusOK, items)
}

func (h *Handler) AddToCart(c *gin.Context) {
	sessionID := c.GetHeader("X-Session-ID")
	if sessionID == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "session_id required"})
		return
	}

	var req AddToCartRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	if req.Quantity <= 0 {
		req.Quantity = 1
	}

	ctx := c.Request.Context()

	var cartID string
	err := h.db.QueryRow(ctx,
		`INSERT INTO carts (session_id) VALUES ($1)
		 ON CONFLICT (session_id) DO UPDATE SET session_id = EXCLUDED.session_id
		 RETURNING id`, sessionID).Scan(&cartID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	var item CartItem
	err = h.db.QueryRow(ctx,
		`WITH inserted AS (
			INSERT INTO cart_items (cart_id, product_id, size, quantity)
			VALUES ($1, $2, $3, $4)
			ON CONFLICT (cart_id, product_id, size) 
			DO UPDATE SET quantity = cart_items.quantity + EXCLUDED.quantity
			RETURNING id, product_id, size, quantity
		)
		SELECT i.id, i.product_id, p.name, p.slug, i.size, i.quantity, 
		       p.price_usd, p.price_uah, p.images[1]
		FROM inserted i
		JOIN products p ON i.product_id = p.id`,
		cartID, req.ProductID, req.Size, req.Quantity).Scan(
		&item.ID, &item.ProductID, &item.ProductName, &item.ProductSlug,
		&item.Size, &item.Quantity, &item.PriceUSD, &item.PriceUAH, &item.Image)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, item)
}

func (h *Handler) UpdateCartItem(c *gin.Context) {
	itemID := c.Param("id")

	var body map[string]int
	if err := c.ShouldBindJSON(&body); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	quantity, ok := body["quantity"]
	if !ok {
		c.JSON(http.StatusBadRequest, gin.H{"error": "quantity required"})
		return
	}

	ctx := c.Request.Context()

	if quantity <= 0 {
		_, err := h.db.Exec(ctx, `DELETE FROM cart_items WHERE id = $1`, itemID)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}
		c.Status(http.StatusNoContent)
		return
	}

	var item CartItem
	err := h.db.QueryRow(ctx,
		`WITH updated AS (
			UPDATE cart_items SET quantity = $1 WHERE id = $2
			RETURNING id, product_id, size, quantity
		)
		SELECT u.id, u.product_id, p.name, p.slug, u.size, u.quantity,
		       p.price_usd, p.price_uah, p.images[1]
		FROM updated u
		JOIN products p ON u.product_id = p.id`,
		quantity, itemID).Scan(
		&item.ID, &item.ProductID, &item.ProductName, &item.ProductSlug,
		&item.Size, &item.Quantity, &item.PriceUSD, &item.PriceUAH, &item.Image)
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "item not found"})
		return
	}

	c.JSON(http.StatusOK, item)
}

func (h *Handler) RemoveFromCart(c *gin.Context) {
	itemID := c.Param("id")

	result, err := h.db.Exec(c.Request.Context(),
		`DELETE FROM cart_items WHERE id = $1`, itemID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	if result.RowsAffected() == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "item not found"})
		return
	}

	c.Status(http.StatusNoContent)
}

func (h *Handler) ClearCart(c *gin.Context) {
	sessionID := c.GetHeader("X-Session-ID")
	if sessionID == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "session_id required"})
		return
	}

	_, err := h.db.Exec(c.Request.Context(),
		`DELETE FROM cart_items 
		 WHERE cart_id = (SELECT id FROM carts WHERE session_id = $1)`, sessionID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.Status(http.StatusNoContent)
}

func (h *Handler) CreateOrder(c *gin.Context) {
	sessionID := c.GetHeader("X-Session-ID")
	if sessionID == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "session_id required"})
		return
	}

	var req CreateOrderRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	ctx := c.Request.Context()

	tx, err := h.db.Begin(ctx)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	defer tx.Rollback(ctx)

	rows, err := tx.Query(ctx,
		`SELECT ci.product_id, p.name, ci.size, ci.quantity, p.price_usd, p.price_uah
		 FROM cart_items ci
		 JOIN carts ca ON ci.cart_id = ca.id
		 JOIN products p ON ci.product_id = p.id
		 WHERE ca.session_id = $1`, sessionID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	type cartData struct {
		productID   string
		productName string
		size        string
		quantity    int
		priceUSD    float64
		priceUAH    float64
	}

	var cartItems []cartData
	var totalUSD, totalUAH float64

	for rows.Next() {
		var item cartData
		rows.Scan(&item.productID, &item.productName, &item.size,
			&item.quantity, &item.priceUSD, &item.priceUAH)
		totalUSD += item.priceUSD * float64(item.quantity)
		totalUAH += item.priceUAH * float64(item.quantity)
		cartItems = append(cartItems, item)
	}
	rows.Close()

	if len(cartItems) == 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "cart is empty"})
		return
	}

	var orderID string
	err = tx.QueryRow(ctx,
		`INSERT INTO orders (session_id, total_usd, total_uah, customer_name, 
		 customer_phone, customer_email, delivery_method, city, warehouse)
		 VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
		 RETURNING id`,
		sessionID, totalUSD, totalUAH, req.CustomerName, req.CustomerPhone,
		req.CustomerEmail, req.DeliveryMethod, req.City, req.Warehouse).Scan(&orderID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	var orderItems []OrderItem
	for _, item := range cartItems {
		_, err = tx.Exec(ctx,
			`INSERT INTO order_items (order_id, product_id, product_name, size, quantity, price_usd, price_uah)
			 VALUES ($1, $2, $3, $4, $5, $6, $7)`,
			orderID, item.productID, item.productName, item.size,
			item.quantity, item.priceUSD, item.priceUAH)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
			return
		}

		orderItems = append(orderItems, OrderItem{
			ProductName: item.productName,
			Size:        item.size,
			Quantity:    item.quantity,
			PriceUSD:    item.priceUSD,
			PriceUAH:    item.priceUAH,
		})
	}

	_, err = tx.Exec(ctx,
		`DELETE FROM cart_items 
		 WHERE cart_id = (SELECT id FROM carts WHERE session_id = $1)`, sessionID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	if err = tx.Commit(ctx); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	order := Order{
		ID:             orderID,
		Status:         "pending",
		TotalUSD:       totalUSD,
		TotalUAH:       totalUAH,
		CustomerName:   req.CustomerName,
		CustomerPhone:  req.CustomerPhone,
		CustomerEmail:  req.CustomerEmail,
		DeliveryMethod: req.DeliveryMethod,
		City:           req.City,
		Warehouse:      req.Warehouse,
		Items:          orderItems,
	}

	c.JSON(http.StatusCreated, order)
}

func (h *Handler) GetOrder(c *gin.Context) {
	orderID := c.Param("id")
	ctx := c.Request.Context()

	var order Order
	err := h.db.QueryRow(ctx,
		`SELECT id, status, total_usd, total_uah, customer_name, customer_phone,
		 customer_email, delivery_method, city, warehouse
		 FROM orders WHERE id = $1`, orderID).Scan(
		&order.ID, &order.Status, &order.TotalUSD, &order.TotalUAH,
		&order.CustomerName, &order.CustomerPhone, &order.CustomerEmail,
		&order.DeliveryMethod, &order.City, &order.Warehouse)
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "order not found"})
		return
	}

	rows, err := h.db.Query(ctx,
		`SELECT product_name, size, quantity, price_usd, price_uah
		 FROM order_items WHERE order_id = $1`, orderID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	defer rows.Close()

	for rows.Next() {
		var item OrderItem
		rows.Scan(&item.ProductName, &item.Size, &item.Quantity,
			&item.PriceUSD, &item.PriceUAH)
		order.Items = append(order.Items, item)
	}

	c.JSON(http.StatusOK, order)
}

func (h *Handler) RemoveOrder(c *gin.Context) {
	orderID := c.Param("id")

	result, err := h.db.Exec(c.Request.Context(),
		`DELETE FROM orders WHERE id = $1`, orderID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	if result.RowsAffected() == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "order not found"})
		return
	}

	c.Status(http.StatusNoContent)
}

func main() {
	godotenv.Load()

	pool, err := pgxpool.New(context.Background(), os.Getenv("NEON_DATABASE_URL"))
	if err != nil {
		log.Fatal("Unable to connect to database:", err)
	}
	defer pool.Close()

	h := &Handler{db: pool}

	router := gin.Default()

	router.GET("/api/v1/products", h.GetProducts)
	router.GET("/api/v1/products/:slug", h.GetProduct)

	router.GET("/api/v1/collections", h.GetCollections)

	router.GET("/api/v1/cart", h.GetCart)
	router.POST("/api/v1/cart/items", h.AddToCart)
	router.PATCH("/api/v1/cart/items/:id", h.UpdateCartItem)
	router.DELETE("/api/v1/cart/items/:id", h.RemoveFromCart)
	router.DELETE("/api/v1/cart", h.ClearCart)

	router.POST("/api/v1/orders", h.CreateOrder)
	router.GET("/api/v1/orders/:id", h.GetOrder)
	router.DELETE("/api/v1/orders/:id", h.RemoveOrder)

	router.Run(":8080")
}