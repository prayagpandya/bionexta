import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { LifeSciences } from './pages/LifeSciences';
import { Biotechnology } from './pages/Biotechnology';
import { Pharmaceutical } from './pages/Pharmaceutical';
import { Nutraceutical } from './pages/Nutraceutical';
import { Agriculture } from './pages/Agriculture';
import { ContractFarming } from './pages/ContractFarming';
import { AgriSolutions } from './pages/AgriSolutions';
import { AgriProduction } from './pages/AgriProduction';
import { AgriAI } from './pages/AgriAI';
import { Sustainability } from './pages/Sustainability';
import { EnvironmentalCredits } from './pages/EnvironmentalCredits';
import { SustainableAgriculture } from './pages/SustainableAgriculture';
import { Wellness } from './pages/Wellness';
import { WellnessRetreats } from './pages/WellnessRetreats';
import { AgriculturalTourism } from './pages/AgriculturalTourism';
import { Research } from './pages/Research';
import { FarmersPartners } from './pages/FarmersPartners';
import { KnowledgeCentre } from './pages/KnowledgeCentre';
import { Contact } from './pages/Contact';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/science-innovation" element={<LifeSciences />} />
          <Route
            path="/science-innovation/biotechnology"
            element={<Biotechnology />} />
          <Route
            path="/science-innovation/pharmaceutical"
            element={<Pharmaceutical />} />
          
          <Route
            path="/science-innovation/nutraceuticals"
            element={<Nutraceutical />} />
          <Route
            path="/life-sciences"
            element={<Navigate to="/science-innovation" replace />} />
          <Route
            path="/life-sciences/biotechnology"
            element={<Navigate to="/science-innovation/biotechnology" replace />} />
          <Route
            path="/life-sciences/pharmaceutical"
            element={<Navigate to="/science-innovation/pharmaceutical" replace />} />
          <Route
            path="/life-sciences/nutraceuticals"
            element={<Navigate to="/science-innovation/nutraceuticals" replace />} />
          
          <Route path="/agriculture" element={<Agriculture />} />
          <Route
            path="/agriculture/contract-farming"
            element={<ContractFarming />} />
          
          <Route
            path="/agriculture/agri-solutions"
            element={<AgriSolutions />} />
          
          <Route
            path="/agriculture/agri-production"
            element={<AgriProduction />} />
          
          <Route path="/agriculture/agri-ai" element={<AgriAI />} />
          <Route path="/sustainability" element={<Sustainability />} />
          <Route
            path="/sustainability/environmental-credits"
            element={<EnvironmentalCredits />} />
          
          <Route
            path="/sustainability/sustainable-agriculture"
            element={<SustainableAgriculture />} />
          
          <Route path="/wellness" element={<Wellness />} />
          <Route path="/wellness/retreats" element={<WellnessRetreats />} />
          <Route
            path="/wellness/agricultural-tourism"
            element={<AgriculturalTourism />} />
          
          <Route path="/research" element={<Research />} />
          <Route path="/farmers-partners" element={<FarmersPartners />} />
          <Route path="/knowledge-centre" element={<KnowledgeCentre />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>);

}