import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ListPage } from "./list";
import { DetailPage } from "./detail";
import { RickAndMortyPage } from "./rick-and-morty";
import { Navbar } from "./navbar";
import { RickAndMortyDetailPage } from "./rick-and-morty-detail";

export const App: React.FC = () => {
  return (
     <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/list" />} />
        <Route path="/list" element={<ListPage />} />
        <Route path="/detail/:id" element={<DetailPage />} />
        <Route path="/rick-and-morty" element={<RickAndMortyPage />} />
        <Route path="/rick-and-morty/:id" element={<RickAndMortyDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
};