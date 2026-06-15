import { ListItemsController } from '../controllers/listItemsController';
import { Request, Response } from 'express';

describe('ListItemsController', () => {
  it('should return an empty array initially', () => {
    const req = {} as Request;
    const res = {
      json: jest.fn(),
    } as unknown as Response;

    ListItemsController.list(req, res);

    expect(res.json).toHaveBeenCalledWith([]);
  });
});
