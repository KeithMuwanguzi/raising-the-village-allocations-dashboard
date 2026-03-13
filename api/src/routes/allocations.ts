import { Router, Request, Response } from 'express';
import { db, getNextId } from '../data/db';
import { CreateAllocationDto, UpdateAllocationDto } from '../types/allocation';

const router = Router();

router.get('/', (_req: Request, res: Response) => {
  res.json(db);
});

router.post('/', (req: Request, res: Response) => {
  const body = req.body as CreateAllocationDto;

  if (!body.village?.trim()) {
    return res.status(400).json({ error: 'Village name is required' });
  }
  if (!body.cluster?.trim()) {
    return res.status(400).json({ error: 'Cluster is required' });
  }
  if (!body.beneficiaries || Number(body.beneficiaries) <= 0) {
    return res.status(400).json({ error: 'Beneficiaries must be a positive number' });
  }
  if (!body.seedsBudget || Number(body.seedsBudget) < 0) {
    return res.status(400).json({ error: 'Seeds budget must be a non-negative number' });
  }
  if (!body.toolsBudget || Number(body.toolsBudget) < 0) {
    return res.status(400).json({ error: 'Tools budget must be a non-negative number' });
  }

  const allocation = {
    id: getNextId(),
    village: body.village.trim(),
    cluster: body.cluster.trim(),
    beneficiaries: Number(body.beneficiaries),
    seedsBudget: Number(body.seedsBudget),
    toolsBudget: Number(body.toolsBudget),
  };

  db.push(allocation);
  return res.status(201).json(allocation);
});

router.put('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  const index = db.findIndex((a) => a.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Allocation not found' });
  }

  const body = req.body as UpdateAllocationDto;
  db[index] = { ...db[index], ...body };
  return res.json(db[index]);
});

router.delete('/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id, 10);
  const index = db.findIndex((a) => a.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Allocation not found' });
  }

  db.splice(index, 1);
  return res.status(204).send();
});

export default router;
