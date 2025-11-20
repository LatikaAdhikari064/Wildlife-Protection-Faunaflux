import React, { useState, useEffect } from 'react';
import Overview from "../../components/Population_comp/Overview.jsx";
import StatsCard from "../../components/Population_comp/StatsCard.jsx";
import ChartsDashboard from "../../components/Population_comp/ChartsDashboard.jsx";
import Navbar from "../../components/Header/Header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import Species from '../../components/Population_comp/Species.jsx';

// --- 🧠 MOCK DATASETS (Simulating MongoDB Collections) ---

// 1. Protected Areas Dataset
const MOCK_PROTECTED_AREAS = [
  {
    name: "Jim Corbett National Park",
    area_covered_km2: "1318.5",
    category: "National Park",
    conservation_status: "Project Tiger Reserve",
    location: "Uttarakhand, India",
    species_ids: ["TIGER001", "PANDA002", "BIRD003", "TURTLE004"],
    animal_types: ["Mammals", "Birds", "Reptiles"],
  },
  {
    name: "Sundarbans National Park",
    area_covered_km2: "1330.1",
    category: "Biosphere Reserve",
    conservation_status: "World Heritage Site",
    location: "West Bengal, India",
    species_ids: ["TIGER001", "MARINE005", "BIRD006"],
    animal_types: ["Mammals", "Marine Life", "Birds"],
  },
  {
    name: "Kaziranga National Park",
    area_covered_km2: "858.98",
    category: "National Park",
    conservation_status: "World Heritage Site",
    location: "Assam, India",
    species_ids: ["RHINO007", "TIGER001", "BIRD008"],
    animal_types: ["Mammals", "Birds"],
  },
  // Add more mock areas here...
];

// 2. Species Spotlight Dataset (details for the spotlight section)
const MOCK_SPECIES_DATA = {
    "TIGER001": {
        image: "Pop3", // Use the placeholder image tag for now
        title: "Bengal Tiger",
        status: "Endangered",
        habitat: "India, Bangladesh, Nepal",
        population: "Approx. 3,900 globally",
        threat: "Poaching & Habitat Fragmentation",
        description: "Habitat restoration and anti-poaching patrols have shown promising results for tiger population recovery.",
    },
    "RHINO007": {
        image: "Pop2",
        title: "One-Horned Rhino",
        status: "Vulnerable",
        habitat: "Kaziranga (Assam, India)",
        population: "Approx. 4,014 globally",
        threat: "Poaching for horn",
        description: "A major success story; population has increased due to strict protection and conservation efforts.",
    },
    "BIRD003": {
      image: "Pop4",
      title: "Great Hornbill",
      status: "Near Threatened",
      habitat: "Jim Corbett and SE Asia",
      population: "Declining",
      threat: "Hunting & Deforestation",
      description: "Nesting site protection is crucial for the survival of this magnificent, forest-dwelling species.",
    },
    "TURTLE004": {
      image: "Pop2",
      title: "Indian Pond Turtle",
      status: "Least Concern",
      habitat: "Jim Corbett and South Asia",
      population: "Stable",
      threat: "Pet trade",
      description: "Found commonly in freshwater bodies of the park, their population is currently stable.",
    },
    "MARINE005": {
        image: "Pop4",
        title: "Estuarine Crocodile",
        status: "Least Concern",
        habitat: "Sundarbans Mangrove Forests",
        population: "Stable, but monitored",
        threat: "Habitat loss",
        description: "Large numbers inhabit the brackish waters of the delta, a keystone predator in the ecosystem.",
    },
    // Add more species details...
};


export default function NormalPopulation() {
    const [searchTerm, setSearchTerm] = useState("Jim Corbett National Park"); // Default Area
    const [selectedArea, setSelectedArea] = useState(MOCK_PROTECTED_AREAS[0]);

    // 💡 Simulated search effect - updates the area data when the search term changes.
    useEffect(() => {
        const foundArea = MOCK_PROTECTED_AREAS.find(
            (area) => area.name.toLowerCase() === searchTerm.toLowerCase()
        );

        // If a match is found, update the selected area state.
        if (foundArea) {
            setSelectedArea(foundArea);
        } else {
            // Fallback to a default or show an "Area Not Found" state
            setSelectedArea(MOCK_PROTECTED_AREAS[0]); // Reset to default for demo
        }
    }, [searchTerm]);

    // 💡 Function to get the spotlight species for the selected area
    const getSpotlightSpecies = () => {
        if (!selectedArea) return [];

        // Map the species_ids in the selected area to the full species data
        const speciesToDisplay = selectedArea.species_ids
            .slice(0, 4) // Limit to 4 for the spotlight section
            .map(id => MOCK_SPECIES_DATA[id])
            .filter(species => species); // Filter out any undefined entries

        return speciesToDisplay;
    };

    // 💡 Function to get the chart data for the selected area's animal types
    const getChartData = () => {
        const mockTrendData = {
            "Mammals": [1000, 950, 870, 780, 720, 680], // Mammal decline trend
            "Birds": [1300, 1200, 1150, 1080, 1020, 970], // Bird decline trend
            "Marine Life": [800, 760, 710, 640, 610, 590], // Marine decline trend
            "Reptiles": [600, 590, 585, 570, 565, 560], // Reptile trend
        };

        const datasets = selectedArea.animal_types.map((type, index) => {
            const colors = ["#166534", "#22c55e", "#10b981", "#3b82f6"]; // Different colors
            return {
                label: type,
                data: mockTrendData[type] || [0, 0, 0, 0, 0, 0], // Use mock data or empty array
                borderColor: colors[index % colors.length],
                backgroundColor: `${colors[index % colors.length]}20`, // Light transparency
                tension: 0.4,
                fill: true,
            };
        });

        return {
          labels: ["2000", "2005", "2010", "2015", "2020", "2025"],
          datasets: datasets,
        };
    };


    return (
        <main className="min-h-screen bg-gray-50 text-gray-800">
            <Navbar />

            {/* Pass the setter to Overview for search functionality */}
            <Overview
                onSearch={setSearchTerm}
                suggestions={MOCK_PROTECTED_AREAS.map(a => a.name)}
            />

            {/* Update the StatsCard with Area data */}
            <StatsCard areaData={selectedArea} />

            <div>
                {/* Update the Species Spotlight with dynamic species data */}
                <Species dynamicSpecies={getSpotlightSpecies()} />

                {/* Update the Charts with dynamic population data */}
                <ChartsDashboard chartData={getChartData()} areaName={selectedArea.name} />
            </div>

            <Footer />
        </main>
    );
}