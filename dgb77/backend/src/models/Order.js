const mongoose = require('mongoose');

// Order Schema
const orderSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        orderNumber: {
            type: String,
            unique: true,
            required: true
        },
        items: [
            {
                productId: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'Product',
                    required: true
                },
                productName: String,
                quantity: {
                    type: Number,
                    required: true
                },
                price: {
                    type: Number,
                    required: true
                },
                subtotal: {
                    type: Number,
                    required: true
                }
            }
        ],
        totalAmount: {
            type: Number,
            required: true
        },
        shippingAddress: {
            fullName: String,
            email: String,
            phone: String,
            city: String,
            country: String,
            zipCode: String,
            fullAddress: String
        },
        shippingCost: {
            type: Number,
            default: 0
        },
        discount: {
            type: Number,
            default: 0
        },
        status: {
            type: String,
            enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
            default: 'pending'
        },
        paymentStatus: {
            type: String,
            enum: ['pending', 'completed', 'failed', 'refunded'],
            default: 'pending'
        },
        paymentMethod: {
            type: String,
            enum: ['credit_card', 'debit_card', 'paypal', 'stripe', 'bank_transfer'],
            default: 'credit_card'
        },
        notes: String,
        trackingNumber: String,
        estimatedDelivery: Date,
        actualDelivery: Date,
        createdAt: {
            type: Date,
            default: Date.now
        },
        updatedAt: {
            type: Date,
            default: Date.now
        }
    },
    {
        timestamps: true
    }
);

// Middleware لتوليد رقم الطلب
orderSchema.pre('save', async function(next) {
    if (!this.isNew) return next();

    try {
        const count = await mongoose.model('Order').countDocuments();
        const date = new Date();
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        this.orderNumber = `TH-${year}${month}${day}-${String(count + 1).padStart(5, '0')}`;
        next();
    } catch (error) {
        next(error);
    }
});

module.exports = mongoose.model('Order', orderSchema);
