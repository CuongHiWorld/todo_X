import mongoose from 'mongoose'

const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true // neu tieu de co khoang trang thi se xoa di
        },
        status: {
            type: String,
            enum: ['active', 'completed'],
            default: 'active'
        },
        completedAt: {
            type: Date,
            default: null
        },
    },
    {
        timestamps: true // tao createdAt va updatedAt
    }
)

const Task = mongoose.model('Task', taskSchema)

export default Task