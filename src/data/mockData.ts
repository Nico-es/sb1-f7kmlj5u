import { Location, Farmer, ProductionRecord } from '../types';

export const mockLocations: Location[] = [
  // Regiones (Regions)
  { id: 'reg-1', name: 'Región Continental', type: 'region' },
  { id: 'reg-2', name: 'Región Insular', type: 'region' },
  
  // Provincias (Provinces)
  { id: 'prov-1', name: 'Litoral', type: 'province', parentId: 'reg-2' },
  { id: 'prov-2', name: 'Annobón', type: 'province', parentId: 'reg-2' },
  { id: 'prov-3', name: 'Wele-Nzas', type: 'province', parentId: 'reg-1' },
  { id: 'prov-4', name: 'Centro Sur', type: 'province', parentId: 'reg-1' },
  { id: 'prov-5', name: 'Kié-Ntem', type: 'province', parentId: 'reg-1' },
  { id: 'prov-6', name: 'Djibloho', type: 'province', parentId: 'reg-1' },
  
  // Distritos (Districts) - Litoral
  { id: 'dist-1', name: 'Malabo', type: 'district', parentId: 'prov-1' },
  { id: 'dist-2', name: 'Baney', type: 'district', parentId: 'prov-1' },
  { id: 'dist-3', name: 'Luba', type: 'district', parentId: 'prov-1' },
  { id: 'dist-4', name: 'Riaba', type: 'district', parentId: 'prov-1' },
  
  // Distritos - Annobón
  { id: 'dist-5', name: 'San Antonio de Palé', type: 'district', parentId: 'prov-2' },
  
  // Distritos - Wele-Nzas
  { id: 'dist-6', name: 'Mongomo', type: 'district', parentId: 'prov-3' },
  { id: 'dist-7', name: 'Aconibe', type: 'district', parentId: 'prov-3' },
  { id: 'dist-8', name: 'Añisoc', type: 'district', parentId: 'prov-3' },
  
  // Distritos - Centro Sur
  { id: 'dist-9', name: 'Evinayong', type: 'district', parentId: 'prov-4' },
  { id: 'dist-10', name: 'Acurenam', type: 'district', parentId: 'prov-4' },
  { id: 'dist-11', name: 'Niefang', type: 'district', parentId: 'prov-4' },
  
  // Distritos - Kié-Ntem
  { id: 'dist-12', name: 'Ebebiyín', type: 'district', parentId: 'prov-5' },
  { id: 'dist-13', name: 'Mikomeseng', type: 'district', parentId: 'prov-5' },
  { id: 'dist-14', name: 'Nsork', type: 'district', parentId: 'prov-5' },
  
  // Distritos - Djibloho
  { id: 'dist-15', name: 'Djibloho', type: 'district', parentId: 'prov-6' },
  
  // Ciudades (Cities)
  { id: 'city-1', name: 'Malabo', type: 'city', parentId: 'dist-1' },
  { id: 'city-2', name: 'Baney', type: 'city', parentId: 'dist-2' },
  { id: 'city-3', name: 'Luba', type: 'city', parentId: 'dist-3' },
  { id: 'city-4', name: 'Riaba', type: 'city', parentId: 'dist-4' },
  { id: 'city-5', name: 'San Antonio de Palé', type: 'city', parentId: 'dist-5' },
  { id: 'city-6', name: 'Mongomo', type: 'city', parentId: 'dist-6' },
  { id: 'city-7', name: 'Aconibe', type: 'city', parentId: 'dist-7' },
  { id: 'city-8', name: 'Añisoc', type: 'city', parentId: 'dist-8' },
  { id: 'city-9', name: 'Evinayong', type: 'city', parentId: 'dist-9' },
  { id: 'city-10', name: 'Acurenam', type: 'city', parentId: 'dist-10' },
  { id: 'city-11', name: 'Niefang', type: 'city', parentId: 'dist-11' },
  { id: 'city-12', name: 'Ebebiyín', type: 'city', parentId: 'dist-12' },
  { id: 'city-13', name: 'Mikomeseng', type: 'city', parentId: 'dist-13' },
  { id: 'city-14', name: 'Nsork', type: 'city', parentId: 'dist-14' },
  { id: 'city-15', name: 'Djibloho', type: 'city', parentId: 'dist-15' },
  
  // Pueblos (Towns) - Malabo area
  { id: 'town-1', name: 'Ela Nguema', type: 'town', parentId: 'city-1' },
  { id: 'town-2', name: 'Paraíso', type: 'town', parentId: 'city-1' },
  { id: 'town-3', name: 'Sampaka', type: 'town', parentId: 'city-2' },
  { id: 'town-4', name: 'Rebola', type: 'town', parentId: 'city-2' },
  { id: 'town-5', name: 'Musola', type: 'town', parentId: 'city-3' },
  { id: 'town-6', name: 'Ureca', type: 'town', parentId: 'city-4' },
  
  // Pueblos - Continental region
  { id: 'town-7', name: 'Bata', type: 'town', parentId: 'city-6' },
  { id: 'town-8', name: 'Ayamiken', type: 'town', parentId: 'city-7' },
  { id: 'town-9', name: 'Bicurga', type: 'town', parentId: 'city-8' },
  { id: 'town-10', name: 'Akurenam', type: 'town', parentId: 'city-10' },
  { id: 'town-11', name: 'Nsok', type: 'town', parentId: 'city-11' },
  { id: 'town-12', name: 'Ncue', type: 'town', parentId: 'city-12' },
  { id: 'town-13', name: 'Oyem', type: 'town', parentId: 'city-13' },
  { id: 'town-14', name: 'Nkimi', type: 'town', parentId: 'city-14' },
  
  // Aldeas (Villages)
  { id: 'vill-1', name: 'Malabo II', type: 'village', parentId: 'town-1' },
  { id: 'vill-2', name: 'Malabo III', type: 'village', parentId: 'town-1' },
  { id: 'vill-3', name: 'Las Palmas', type: 'village', parentId: 'town-2' },
  { id: 'vill-4', name: 'Sampaka I', type: 'village', parentId: 'town-3' },
  { id: 'vill-5', name: 'Sampaka II', type: 'village', parentId: 'town-3' },
  { id: 'vill-6', name: 'Rebola Centro', type: 'village', parentId: 'town-4' },
  { id: 'vill-7', name: 'Musola Norte', type: 'village', parentId: 'town-5' },
  { id: 'vill-8', name: 'Ureca Sur', type: 'village', parentId: 'town-6' },
  { id: 'vill-9', name: 'Bata Centro', type: 'village', parentId: 'town-7' },
  { id: 'vill-10', name: 'Ayamiken Este', type: 'village', parentId: 'town-8' },
  { id: 'vill-11', name: 'Bicurga Oeste', type: 'village', parentId: 'town-9' },
  { id: 'vill-12', name: 'Akurenam Central', type: 'village', parentId: 'town-10' },
  { id: 'vill-13', name: 'Nsok Norte', type: 'village', parentId: 'town-11' },
  { id: 'vill-14', name: 'Ncue Centro', type: 'village', parentId: 'town-12' },
  { id: 'vill-15', name: 'Oyem Sur', type: 'village', parentId: 'town-13' },
  { id: 'vill-16', name: 'Nkimi Este', type: 'village', parentId: 'town-14' },
];

export const mockFarmers: Farmer[] = [
  // Farmers from Bioko Island (Litoral Province)
  {
    id: 'farmer-001',
    name: 'María Nsue Obiang',
    email: 'maria.nsue@agribase.gq',
    phone: '+240-222-123-456',
    address: {
      street: 'Calle Principal 15',
      locationId: 'vill-1',
      postalCode: '1001'
    },
    dateJoined: '2023-01-15',
    status: 'active',
    products: ['Cacao', 'Plátano', 'Yuca'],
    farmSize: 12.5,
    farmType: 'Cultivos Mixtos'
  },
  {
    id: 'farmer-002',
    name: 'José Mba Nguema',
    email: 'jose.mba@agribase.gq',
    phone: '+240-222-234-567',
    address: {
      street: 'Avenida de la Independencia 42',
      locationId: 'vill-2',
      postalCode: '1002'
    },
    dateJoined: '2023-02-20',
    status: 'active',
    products: ['Café', 'Malanga', 'Ñame'],
    farmSize: 8.3,
    farmType: 'Agricultura Familiar'
  },
  {
    id: 'farmer-003',
    name: 'Carmen Ondo Bile',
    email: 'carmen.ondo@agribase.gq',
    phone: '+240-222-345-678',
    address: {
      street: 'Barrio Las Flores 23',
      locationId: 'vill-3',
      postalCode: '1003'
    },
    dateJoined: '2023-03-10',
    status: 'active',
    products: ['Tomate', 'Pimiento', 'Cebolla'],
    farmSize: 3.2,
    farmType: 'Horticultura'
  },
  {
    id: 'farmer-004',
    name: 'Antonio Esono Michá',
    email: 'antonio.esono@agribase.gq',
    phone: '+240-222-456-789',
    address: {
      street: 'Zona Rural Km 5',
      locationId: 'vill-4',
      postalCode: '2001'
    },
    dateJoined: '2022-11-25',
    status: 'active',
    products: ['Cacao', 'Café', 'Plátano'],
    farmSize: 25.7,
    farmType: 'Plantación Comercial'
  },
  {
    id: 'farmer-005',
    name: 'Esperanza Nvó Asangono',
    email: 'esperanza.nvo@agribase.gq',
    phone: '+240-222-567-890',
    address: {
      street: 'Carretera Nacional 18',
      locationId: 'vill-5',
      postalCode: '2002'
    },
    dateJoined: '2023-04-12',
    status: 'active',
    products: ['Yuca', 'Malanga', 'Plátano'],
    farmSize: 6.8,
    farmType: 'Cultivos de Subsistencia'
  },
  
  // Farmers from Continental Region
  {
    id: 'farmer-006',
    name: 'Francisco Ela Mangue',
    email: 'francisco.ela@agribase.gq',
    phone: '+240-333-123-456',
    address: {
      street: 'Poblado Central 7',
      locationId: 'vill-9',
      postalCode: '3001'
    },
    dateJoined: '2022-08-30',
    status: 'active',
    products: ['Cacao', 'Café', 'Palmiste'],
    farmSize: 45.2,
    farmType: 'Plantación Extensiva'
  },
  {
    id: 'farmer-007',
    name: 'Rosario Nchama Obiang',
    email: 'rosario.nchama@agribase.gq',
    phone: '+240-333-234-567',
    address: {
      street: 'Sector Agrícola 12',
      locationId: 'vill-10',
      postalCode: '3002'
    },
    dateJoined: '2023-01-08',
    status: 'active',
    products: ['Arroz', 'Maíz', 'Frijoles'],
    farmSize: 18.9,
    farmType: 'Cereales y Legumbres'
  },
  {
    id: 'farmer-008',
    name: 'Teodoro Nguema Obiang',
    email: 'teodoro.nguema@agribase.gq',
    phone: '+240-333-345-678',
    address: {
      street: 'Zona Forestal 25',
      locationId: 'vill-11',
      postalCode: '3003'
    },
    dateJoined: '2022-12-15',
    status: 'active',
    products: ['Cacao', 'Nuez de Palma', 'Frutas Tropicales'],
    farmSize: 32.4,
    farmType: 'Agroforestería'
  },
  {
    id: 'farmer-009',
    name: 'Consolación Asue Bela',
    email: 'consolacion.asue@agribase.gq',
    phone: '+240-333-456-789',
    address: {
      street: 'Comunidad Rural 8',
      locationId: 'vill-12',
      postalCode: '4001'
    },
    dateJoined: '2023-05-20',
    status: 'active',
    products: ['Yuca', 'Ñame', 'Plátano Verde'],
    farmSize: 9.6,
    farmType: 'Agricultura Tradicional'
  },
  {
    id: 'farmer-010',
    name: 'Guillermo Mba Ela',
    email: 'guillermo.mba@agribase.gq',
    phone: '+240-333-567-890',
    address: {
      street: 'Finca La Esperanza',
      locationId: 'vill-13',
      postalCode: '4002'
    },
    dateJoined: '2022-10-05',
    status: 'active',
    products: ['Café', 'Cacao', 'Aguacate'],
    farmSize: 21.3,
    farmType: 'Cultivos Permanentes'
  },
  {
    id: 'farmer-011',
    name: 'Felicidad Ndong Asangono',
    email: 'felicidad.ndong@agribase.gq',
    phone: '+240-444-123-456',
    address: {
      street: 'Aldea Productiva 14',
      locationId: 'vill-14',
      postalCode: '5001'
    },
    dateJoined: '2023-06-18',
    status: 'active',
    products: ['Tomate', 'Pepino', 'Lechuga'],
    farmSize: 2.8,
    farmType: 'Horticultura Intensiva'
  },
  {
    id: 'farmer-012',
    name: 'Esteban Ondo Bile',
    email: 'esteban.ondo@agribase.gq',
    phone: '+240-444-234-567',
    address: {
      street: 'Cooperativa Agrícola 9',
      locationId: 'vill-15',
      postalCode: '5002'
    },
    dateJoined: '2022-09-12',
    status: 'active',
    products: ['Maíz', 'Sorgo', 'Mijo'],
    farmSize: 15.7,
    farmType: 'Cereales de Secano'
  },
  {
    id: 'farmer-013',
    name: 'Purificación Esono Nchama',
    email: 'purificacion.esono@agribase.gq',
    phone: '+240-444-345-678',
    address: {
      street: 'Proyecto Agrícola 21',
      locationId: 'vill-16',
      postalCode: '5003'
    },
    dateJoined: '2023-07-25',
    status: 'active',
    products: ['Piña', 'Papaya', 'Mango'],
    farmSize: 11.4,
    farmType: 'Fruticultura Tropical'
  },
  {
    id: 'farmer-014',
    name: 'Victoriano Nguema Mba',
    email: 'victoriano.nguema@agribase.gq',
    phone: '+240-555-123-456',
    address: {
      street: 'Hacienda San José',
      locationId: 'vill-6',
      postalCode: '2003'
    },
    dateJoined: '2022-07-14',
    status: 'active',
    products: ['Cacao Fino', 'Café Arábica', 'Vainilla'],
    farmSize: 38.9,
    farmType: 'Cultivos de Exportación'
  },
  {
    id: 'farmer-015',
    name: 'Remedios Asangono Ela',
    email: 'remedios.asangono@agribase.gq',
    phone: '+240-555-234-567',
    address: {
      street: 'Granja Familiar 16',
      locationId: 'vill-7',
      postalCode: '2004'
    },
    dateJoined: '2023-08-30',
    status: 'active',
    products: ['Gallinas', 'Huevos', 'Verduras'],
    farmSize: 4.2,
    farmType: 'Granja Avícola'
  }
];

export const mockProductionRecords: ProductionRecord[] = [
  // 2024 Production Records - Cacao
  { id: 'prod-001', farmerId: 'farmer-001', product: 'Cacao', quantity: 2800, unit: 'kg', date: '2024-01-15', locationId: 'vill-1', notes: 'Cosecha de temporada seca' },
  { id: 'prod-002', farmerId: 'farmer-004', product: 'Cacao', quantity: 5200, unit: 'kg', date: '2024-01-20', locationId: 'vill-4', notes: 'Excelente calidad' },
  { id: 'prod-003', farmerId: 'farmer-006', product: 'Cacao', quantity: 8900, unit: 'kg', date: '2024-02-10', locationId: 'vill-9', notes: 'Plantación comercial' },
  { id: 'prod-004', farmerId: 'farmer-008', product: 'Cacao', quantity: 6400, unit: 'kg', date: '2024-02-15', locationId: 'vill-11', notes: 'Sistema agroforestal' },
  { id: 'prod-005', farmerId: 'farmer-010', product: 'Cacao', quantity: 4200, unit: 'kg', date: '2024-03-05', locationId: 'vill-13', notes: 'Cultivo orgánico' },
  { id: 'prod-006', farmerId: 'farmer-014', product: 'Cacao Fino', quantity: 7800, unit: 'kg', date: '2024-03-12', locationId: 'vill-6', notes: 'Variedad premium' },
  
  // Coffee Production
  { id: 'prod-007', farmerId: 'farmer-002', product: 'Café', quantity: 1200, unit: 'kg', date: '2024-04-08', locationId: 'vill-2', notes: 'Café robusta' },
  { id: 'prod-008', farmerId: 'farmer-004', product: 'Café', quantity: 1800, unit: 'kg', date: '2024-04-15', locationId: 'vill-4', notes: 'Procesamiento húmedo' },
  { id: 'prod-009', farmerId: 'farmer-006', product: 'Café', quantity: 3200, unit: 'kg', date: '2024-04-20', locationId: 'vill-9', notes: 'Café de montaña' },
  { id: 'prod-010', farmerId: 'farmer-010', product: 'Café', quantity: 2100, unit: 'kg', date: '2024-05-02', locationId: 'vill-13', notes: 'Café sombreado' },
  { id: 'prod-011', farmerId: 'farmer-014', product: 'Café Arábica', quantity: 2800, unit: 'kg', date: '2024-05-10', locationId: 'vill-6', notes: 'Café especial' },
  
  // Plantain and Banana Production
  { id: 'prod-012', farmerId: 'farmer-001', product: 'Plátano', quantity: 3500, unit: 'kg', date: '2024-01-25', locationId: 'vill-1', notes: 'Plátano macho' },
  { id: 'prod-013', farmerId: 'farmer-004', product: 'Plátano', quantity: 4200, unit: 'kg', date: '2024-02-28', locationId: 'vill-4', notes: 'Variedad local' },
  { id: 'prod-014', farmerId: 'farmer-005', product: 'Plátano', quantity: 2800, unit: 'kg', date: '2024-03-18', locationId: 'vill-5', notes: 'Cultivo familiar' },
  { id: 'prod-015', farmerId: 'farmer-009', product: 'Plátano Verde', quantity: 1900, unit: 'kg', date: '2024-04-05', locationId: 'vill-12', notes: 'Para consumo local' },
  
  // Cassava (Yuca) Production
  { id: 'prod-016', farmerId: 'farmer-001', product: 'Yuca', quantity: 4800, unit: 'kg', date: '2024-05-15', locationId: 'vill-1', notes: 'Variedad dulce' },
  { id: 'prod-017', farmerId: 'farmer-005', product: 'Yuca', quantity: 3200, unit: 'kg', date: '2024-05-20', locationId: 'vill-5', notes: 'Cultivo de subsistencia' },
  { id: 'prod-018', farmerId: 'farmer-009', product: 'Yuca', quantity: 2600, unit: 'kg', date: '2024-06-08', locationId: 'vill-12', notes: 'Procesamiento artesanal' },
  
  // Malanga Production
  { id: 'prod-019', farmerId: 'farmer-002', product: 'Malanga', quantity: 1800, unit: 'kg', date: '2024-06-12', locationId: 'vill-2', notes: 'Tubérculo tradicional' },
  { id: 'prod-020', farmerId: 'farmer-005', product: 'Malanga', quantity: 2200, unit: 'kg', date: '2024-06-18', locationId: 'vill-5', notes: 'Cultivo húmedo' },
  
  // Vegetable Production
  { id: 'prod-021', farmerId: 'farmer-003', product: 'Tomate', quantity: 850, unit: 'kg', date: '2024-07-05', locationId: 'vill-3', notes: 'Tomate cherry' },
  { id: 'prod-022', farmerId: 'farmer-003', product: 'Pimiento', quantity: 420, unit: 'kg', date: '2024-07-08', locationId: 'vill-3', notes: 'Pimiento dulce' },
  { id: 'prod-023', farmerId: 'farmer-003', product: 'Cebolla', quantity: 320, unit: 'kg', date: '2024-07-12', locationId: 'vill-3', notes: 'Cebolla blanca' },
  { id: 'prod-024', farmerId: 'farmer-011', product: 'Tomate', quantity: 680, unit: 'kg', date: '2024-07-15', locationId: 'vill-14', notes: 'Cultivo intensivo' },
  { id: 'prod-025', farmerId: 'farmer-011', product: 'Pepino', quantity: 540, unit: 'kg', date: '2024-07-18', locationId: 'vill-14', notes: 'Pepino largo' },
  { id: 'prod-026', farmerId: 'farmer-011', product: 'Lechuga', quantity: 280, unit: 'kg', date: '2024-07-20', locationId: 'vill-14', notes: 'Lechuga crespa' },
  
  // Cereal Production
  { id: 'prod-027', farmerId: 'farmer-007', product: 'Arroz', quantity: 3200, unit: 'kg', date: '2024-08-10', locationId: 'vill-10', notes: 'Arroz de secano' },
  { id: 'prod-028', farmerId: 'farmer-007', product: 'Maíz', quantity: 2800, unit: 'kg', date: '2024-08-15', locationId: 'vill-10', notes: 'Maíz amarillo' },
  { id: 'prod-029', farmerId: 'farmer-007', product: 'Frijoles', quantity: 1200, unit: 'kg', date: '2024-08-20', locationId: 'vill-10', notes: 'Frijol negro' },
  { id: 'prod-030', farmerId: 'farmer-012', product: 'Maíz', quantity: 2400, unit: 'kg', date: '2024-08-25', locationId: 'vill-15', notes: 'Maíz criollo' },
  { id: 'prod-031', farmerId: 'farmer-012', product: 'Sorgo', quantity: 1800, unit: 'kg', date: '2024-09-02', locationId: 'vill-15', notes: 'Sorgo granífero' },
  { id: 'prod-032', farmerId: 'farmer-012', product: 'Mijo', quantity: 950, unit: 'kg', date: '2024-09-05', locationId: 'vill-15', notes: 'Mijo perla' },
  
  // Tropical Fruits
  { id: 'prod-033', farmerId: 'farmer-008', product: 'Frutas Tropicales', quantity: 1600, unit: 'kg', date: '2024-09-10', locationId: 'vill-11', notes: 'Frutas mixtas' },
  { id: 'prod-034', farmerId: 'farmer-013', product: 'Piña', quantity: 2200, unit: 'kg', date: '2024-09-15', locationId: 'vill-16', notes: 'Piña golden' },
  { id: 'prod-035', farmerId: 'farmer-013', product: 'Papaya', quantity: 1800, unit: 'kg', date: '2024-09-18', locationId: 'vill-16', notes: 'Papaya hawaiana' },
  { id: 'prod-036', farmerId: 'farmer-013', product: 'Mango', quantity: 1400, unit: 'kg', date: '2024-09-22', locationId: 'vill-16', notes: 'Mango kent' },
  { id: 'prod-037', farmerId: 'farmer-010', product: 'Aguacate', quantity: 1200, unit: 'kg', date: '2024-09-25', locationId: 'vill-13', notes: 'Aguacate hass' },
  
  // Other Products
  { id: 'prod-038', farmerId: 'farmer-002', product: 'Ñame', quantity: 1600, unit: 'kg', date: '2024-10-05', locationId: 'vill-2', notes: 'Ñame blanco' },
  { id: 'prod-039', farmerId: 'farmer-006', product: 'Palmiste', quantity: 3800, unit: 'kg', date: '2024-10-10', locationId: 'vill-9', notes: 'Aceite de palma' },
  { id: 'prod-040', farmerId: 'farmer-008', product: 'Nuez de Palma', quantity: 2400, unit: 'kg', date: '2024-10-12', locationId: 'vill-11', notes: 'Palma africana' },
  { id: 'prod-041', farmerId: 'farmer-014', product: 'Vainilla', quantity: 45, unit: 'kg', date: '2024-10-15', locationId: 'vill-6', notes: 'Vainilla premium' },
  
  // Poultry and Eggs
  { id: 'prod-042', farmerId: 'farmer-015', product: 'Gallinas', quantity: 120, unit: 'unidades', date: '2024-10-20', locationId: 'vill-7', notes: 'Gallinas ponedoras' },
  { id: 'prod-043', farmerId: 'farmer-015', product: 'Huevos', quantity: 2800, unit: 'unidades', date: '2024-10-25', locationId: 'vill-7', notes: 'Huevos frescos' },
  { id: 'prod-044', farmerId: 'farmer-015', product: 'Verduras', quantity: 480, unit: 'kg', date: '2024-10-28', locationId: 'vill-7', notes: 'Verduras de hoja' },
  
  // Additional 2024 records for better analytics
  { id: 'prod-045', farmerId: 'farmer-001', product: 'Cacao', quantity: 3200, unit: 'kg', date: '2024-11-05', locationId: 'vill-1', notes: 'Segunda cosecha' },
  { id: 'prod-046', farmerId: 'farmer-006', product: 'Café', quantity: 2800, unit: 'kg', date: '2024-11-10', locationId: 'vill-9', notes: 'Cosecha tardía' },
  { id: 'prod-047', farmerId: 'farmer-007', product: 'Arroz', quantity: 2400, unit: 'kg', date: '2024-11-15', locationId: 'vill-10', notes: 'Segunda siembra' },
  { id: 'prod-048', farmerId: 'farmer-013', product: 'Piña', quantity: 1800, unit: 'kg', date: '2024-11-20', locationId: 'vill-16', notes: 'Cosecha de fin de año' },
  { id: 'prod-049', farmerId: 'farmer-003', product: 'Tomate', quantity: 720, unit: 'kg', date: '2024-11-25', locationId: 'vill-3', notes: 'Cultivo de temporada' },
  { id: 'prod-050', farmerId: 'farmer-005', product: 'Yuca', quantity: 2800, unit: 'kg', date: '2024-11-30', locationId: 'vill-5', notes: 'Cosecha de cierre' }
];