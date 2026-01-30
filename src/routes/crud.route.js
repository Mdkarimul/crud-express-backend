import { Router } from "express";
import { createData, getAllData,getDataById,updateData,deleteData } from "../controllers/crud.controller.js";
const router = Router();


router.route('/create').post(createData);
router.route('/fetch/:offset/:limit').get(getAllData);

router.route('/:id').get(getDataById).put(updateData).delete(deleteData);
export default router;

