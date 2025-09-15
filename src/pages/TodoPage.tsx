import { useState } from 'react';
import type { FC, FormEvent } from 'react';
import { useTodos } from '@/context/TodoContext';
import type { Todo } from '@/context/TodoContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Label } from '@/components/ui/label';

// Komponen untuk Form (Controlled Form)
const TodoForm: FC = () => {
  const [text, setText] = useState('');
  const { addTodo } = useTodos();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text);
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
      <Input
        type="text"
        placeholder="Add a new to-do..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="flex-grow"
      />
      <Button type="submit">Add</Button>
    </form>
  );
};

// Komponen untuk satu item To-Do
const TodoItem: FC<{ todo: Todo }> = ({ todo }) => {
    const { updateTodo, deleteTodo } = useTodos();
  
    return (
      <div className="flex items-center justify-between p-2 border-b">
        <div className="flex items-center gap-3">
            <Checkbox
                id={`todo-${todo.id}`}
                checked={todo.completed}
                onCheckedChange={(checked) => updateTodo(todo.id, { completed: !!checked })}
            />
            <Label htmlFor={`todo-${todo.id}`} className={`text-lg ${todo.completed ? 'line-through text-muted-foreground' : ''}`}>
                {todo.text}
            </Label>
        </div>
        <Button variant="ghost" size="sm" onClick={() => deleteTodo(todo.id)}>
          Delete
        </Button>
      </div>
    );
  };

// Komponen Halaman Utama To-Do
const TodoPage: FC = () => {
  const { todos } = useTodos();

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>To-Do App with Context API</CardTitle>
      </CardHeader>
      <CardContent>
        <TodoForm />
        <div>
          {todos.length > 0 ? (
            todos.map(todo => <TodoItem key={todo.id} todo={todo} />)
          ) : (
            <p className="text-center text-muted-foreground">No to-dos yet. Add one!</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default TodoPage;