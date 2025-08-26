import { Router } from 'express';
import {
    listarProdutos,
    buscarProdutoPorId,
    criarProduto,
    atualizarProduto,
    deletarProduto
} from '../controllers/produtoController';
import { authMiddleware, adminMiddleware } from '../middleware/auth';
import {
    validateCreateProduto,
    validateUpdateProduto,
    validateProdutoId,
    validatePagination
} from '../middleware/validation';

const router = Router();

router.use(authMiddleware);

router.get('/', validatePagination, listarProdutos);
router.get('/:id', validateProdutoId, buscarProdutoPorId);
router.post('/', adminMiddleware, validateCreateProduto, criarProduto);
router.put('/:id', adminMiddleware, validateProdutoId, validateUpdateProduto, atualizarProduto);
router.delete('/:id', adminMiddleware, validateProdutoId, deletarProduto);

export default router;
