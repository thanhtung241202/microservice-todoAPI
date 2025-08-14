import * as TodoService from '../services/todoServices.js'
// Thêm công việc mới (POST /api/todos)
export const getController = async (req, res) =>
    {
        try
        {
            const todo = await TodoService.getService()
            res.json(todo)
        }
        catch(error)
        {
            console.log(`Error: ${error}`)
        }
    }
// Lấy danh sách công việc (GET /api/todos)
export const postController = async (req, res) =>
{
    try
    {
        const { title } = req.body
        if(!title)
            {
                return res.status(400).json({ message: 'Title is required' });
            }
        const todo = await TodoService.postService(title)
        res.status(201).json(todo)
    }
    catch(error)
    {
        console.log(`Error: ${error}`)
    }
}

// Xóa công việc theo ID (DELETE /api/todos/:id)
export const delController = async (req, res) =>
    {
        try
        {
            const id = req.params.id
            const result = await TodoService.delService(id)
            if (!result) return res.status(404).json({ message: 'Todo not found' });
            res.json({ message: 'Todo deleted' });
        }
        catch (error)
        {
            console.log(`Error: ${error}`)
        }
    }



