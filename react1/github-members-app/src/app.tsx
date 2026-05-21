import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ListPage } from "./list";
import { DetailPage } from "./detail";

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/list" />} />
        <Route path="/list" element={<ListPage />} />
        <Route path="/detail/:id" element={<DetailPage />} />
      </Routes>
    </BrowserRouter>
  );
};