import express from 'express';
import mongoose from 'mongoose';

const tokenschema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },  
    token: {
        type: String,
        required: true  
    },
    jti: {
        type: String,
        required: true  
    },
    sessionId: {
        type: String,
        required: true  
    },
    fingerprint: {
        type: String,
        required: true  
    },
    useragent: {
        type: String
    },
    ip: {
        type: String,
        required: true  
    },
    isUsed: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date, 
        default: Date.now,
        expires: 3600 
    },
    updatedAt: {            
        type: Date,
        default: Date.now
    },
});     

export const Token = mongoose.model('Token', tokenschema);  



export default tokenschema;