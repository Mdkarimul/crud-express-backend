import { Crud } from "../models/crud.model.js";

// Create data public
const createData = async (req, res) => {
  const data = await Crud.create(req.body);
  res.status(201).json({ message: "record created successfully", data: data });
};

// Get data by id public
const getDataById = async (req, res) => {
  const data = await Crud.findOne({ where: { id: req.params.id } });
  res.status(200).json(data);
};

// Update data public
const updateData = async (req, res) => {
  const [affectedRows, [updatedRecord]] = await Crud.update(req.body, {
    where: {
      id: req.params.id,
    },
    returning: true,
  });
  if (affectedRows === 0) {
    return res
      .status(404)
      .json({ success: false, message: "Record not found" });
  }
  res.status(200).json({
    success: true,
    message: "Record updated successfully",
    data: updatedRecord, // Already has the updated data
  });
};

const getAllData = async (req, res) => {
  const offset = req.params.offset;
  const limit = req.params.limit;
  const count = await getCount().then((res) => res);
  const data = await Crud.findAll({ offset: offset, limit: limit });
  res.status(200).json({data:data,count:count});
};

const getCount = async () => {
  const count = await Crud.count();
  return count;
};

const deleteData = async (req, res) => {
  const deletedRows = await Crud.destroy({ where: { id: req.params.id } });
  if (deletedRows === 0) {
    return res
      .status(404)
      .json({ success: false, message: "Record not found" });
  }
  res.status(200).json({
    success: true,
    message: "Record deleted successfully",
  });
};

export { createData, getAllData, getDataById, updateData, getCount,deleteData };
