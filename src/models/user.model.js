import mongoose from "mongoose";

let userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        min: [3, 'name must have atleast 3 characters'],
        required: true,
        trim: true
    },
    email: {
        type: String,
        lowerCase: true,
        unique: [true, '{VALUE} email already exists and cannot be duplicated'],
        required: [true, 'email is required and cannot be empty'],
        trim: true,
        match: [
            /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
            'invalid email format'
        ]
    },
    phone: {
        type: String,
        required: [true, 'phone number is required and cannot be empty'],
        unique: [true, '{VALUE} phone number already exists and cannot be duplicated'],
        trim: true,
        match: [
            /^[6-9]\d{9}$/,
            'invalid phone number'
        ]
    },
    walletBalance: {
        type: Number,
        default: 0,
        min: [0, 'amount cannot be less than 0'],
    },
    isBlocked: {
        type: Boolean,
        default: false,
    },
    kycStatus: {
        type: String,
        default: 'pending',
        enum: {
            values: ['pending', 'approved', 'rejected'],
            message: '{VALUE} is not valid kyc status value.'
        }
    }
},
    {
        timestamps: true
    });

export let User = mongoose.model('User', userSchema);