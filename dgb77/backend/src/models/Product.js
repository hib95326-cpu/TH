const mongoose = require('mongoose');

// Product Schema
const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'اسم المنتج مطلوب'],
            trim: true
        },
        description: {
            type: String,
            required: [true, 'وصف المنتج مطلوب']
        },
        price: {
            type: Number,
            required: [true, 'سعر المنتج مطلوب'],
            min: [0, 'السعر يجب أن يكون موجب']
        },
        originalPrice: {
            type: Number,
            default: null
        },
        category: {
            type: String,
            required: true,
            enum: ['consoles', 'accessories', 'games', 'keyboards', 'mice', 'headsets', 'other']
        },
        stock: {
            type: Number,
            required: true,
            default: 0,
            min: 0
        },
        image: {
            type: String,
            required: true
        },
        images: [String],
        rating: {
            type: Number,
            default: 0,
            min: 0,
            max: 5
        },
        reviews: [
            {
                userId: mongoose.Schema.Types.ObjectId,
                userName: String,
                rating: Number,
                comment: String,
                createdAt: {
                    type: Date,
                    default: Date.now
                }
            }
        ],
        isActive: {
            type: Boolean,
            default: true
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

// Indexes للبحث السريع
productSchema.index({ name: 'text', description: 'text' });
productSchema.index({ category: 1 });
productSchema.index({ price: 1 });

module.exports = mongoose.model('Product', productSchema);
