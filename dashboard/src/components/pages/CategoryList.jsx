import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";


import axios from "axios";
import { Link } from "react-router-dom";
const CategoryList = () => {
  const [categories, setCategories] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:3000/api/v1/category/allcaegorylist")
      .then((res) => setCategories(res.data.data));
  }, []);

  return (
    <>
      <h3 className="font-bold">CategoryList</h3>
      <div className="rounded-md border bg-white mt-4 max-w-1/2">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Category Name</TableHead>
              <TableHead>Description</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {categories.map((item) => (
              <TableRow>
                <TableCell className="font-medium">
                  <span>{item.name}</span>
                </TableCell>

                <TableCell className="max-w-md truncate">
                  <span>{item.description}</span>
                </TableCell>

                <TableCell className="text-right">
                  <div className="flex justify-end gap-x-2">
                    <Link to={`/updatecategory/${item._id}`}>
                      <button className="py-3 px-4 bg-green-500 rounded-lg text-white">
                        Edit
                      </button>
                    </Link>
                    <Link to={""}>
                      <button className="py-3 px-4 bg-red-500 rounded-lg text-white">
                        Delete
                      </button>
                    </Link>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
};

export default CategoryList;
