import Todo from '/Users/nguyentung/Desktop/todo-service/source/models/todoModel.js'



export const getService = async () => {
    return await Todo.find()
};
export const delService = async (id) =>
{
    return await Todo.findByIdAndDelete(id);
}
export const postService = async (title) =>
{
    return await Todo.create({title})
}

