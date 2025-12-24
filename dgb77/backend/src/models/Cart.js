const mongoose = require('mongoose');

// Cart Schema
const cartSchema = new mongoose.Schema(
    {
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            unique: true
        },
        items: [
            {
                productId: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'Product',
                    required: true
                },
                quantity: {
                    type: Number,
                    required: true,
                    min: [1, 'الكمية يجب أن تكون على الأقل 1'],
                    default: 1
                },
                price: {
                    type: Number,
                    required: true
                },
                addedAt: {
                    type: Date,
                    default: Date.now
                }
            }
        ],
        totalPrice: {
            type: Number,
            default: 0
        },
        totalItems: {
            type: Number,
            default: 0
        },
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

// دالة لحساب الإجمالي
cartSchema.methods.calculateTotal = function() {
    this.totalPrice = this.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    this.totalItems = this.items.reduce((sum, item) => sum + item.quantity, 0);
};

// Hook قبل الحفظ
cartSchema.pre('save', function(next) {
    this.calculateTotal();
    next();
});

module.exports = mongoose.model('Cart', cartSchema);
