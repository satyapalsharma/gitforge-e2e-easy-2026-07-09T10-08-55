import express from 'express';
import statsRoute from './routes/statsRoute';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Mount routes
app.use('/api', statsRoute);

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

export default app;
