import express from 'express';
import addItemRoute from './routes/addItemRoute';
import listItemsRoute from './routes/listItemsRoute';
import filterItemsRoute from './routes/filterItemsRoute';

const app = express();
app.use(express.json());

// Mount the add‑item route under the '/api' prefix.
// The route itself defines POST '/add', so the full path becomes '/api/add'.
app.use('/api', addItemRoute);

// Mount the list‑items route under the same prefix.
app.use('/api', listItemsRoute);

// Mount the filter‑items route under the same prefix.
// The route defines GET '/todos', so the full path becomes '/api/todos'.
app.use('/api', filterItemsRoute);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
