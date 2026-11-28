// Indonesia in Numbers — every figure the site shows, each with its source and year.
// Sources are the official publishers: BPS (Statistics Indonesia), the World Bank's
// World Development Indicators, the UN Population Division and UNDP. No figure is
// fetched at run time; this file is the site's whole evidence base.

window.IDN_DATA = {
  country: {
    name: 'Indonesia',
    longName: 'Republic of Indonesia',
    capital: 'Jakarta',
    provinces: 38,
    islands: 'more than 17,000',
    areaKm2: 1904569,
    currency: 'Rupiah (IDR)',
    language: 'Indonesian (Bahasa Indonesia)',
  },

  // Headline cards. value is display-ready; note carries source + year.
  headlines: [
    { label: 'Population', value: '284.4 million', sub: '4th largest in the world', source: 'BPS mid-year projection, 2025' },
    { label: 'Gross domestic product', value: 'US$1.40 trillion', sub: 'Rp22,139 trillion in rupiah', source: 'World Bank / BPS, 2024' },
    { label: 'GDP per person', value: 'US$4,925', sub: 'Upper-middle-income economy', source: 'World Bank, 2024' },
    { label: 'Economic growth', value: '5.03%', sub: 'Real GDP growth, year on year', source: 'BPS, 2024' },
  ],

  // Population counted by each census, millions of people (BPS censuses),
  // plus the BPS mid-year projection for 2025.
  populationByCensus: [
    { year: 1971, millions: 119.21, kind: 'census' },
    { year: 1980, millions: 147.49, kind: 'census' },
    { year: 1990, millions: 179.38, kind: 'census' },
    { year: 2000, millions: 206.26, kind: 'census' },
    { year: 2010, millions: 237.64, kind: 'census' },
    { year: 2020, millions: 270.20, kind: 'census' },
    { year: 2025, millions: 284.44, kind: 'projection' },
  ],

  // Broad age groups, share of the population, 2024 estimate (UN / CIA World Factbook).
  ageShares: [
    { group: '0–14 years', share: 23.8, people: '66.9 million' },
    { group: '15–64 years', share: 68.3, people: '192.2 million' },
    { group: '65 years and over', share: 8.0, people: '22.4 million' },
  ],

  // People indicators: label, value, source and year.
  peopleIndicators: [
    { label: 'Median age', value: '30.1 years', source: 'UN World Population Prospects, 2024' },
    { label: 'Births per woman (fertility rate)', value: '2.11', source: 'UN World Population Prospects, 2024' },
    { label: 'Living in towns and cities', value: '58.8%', source: 'UN / World Bank, 2024' },
    { label: 'Population density', value: '149 people per km²', source: 'World Bank, 2024' },
    { label: 'Life expectancy at birth', value: '71.3 years', source: 'World Bank, 2024' },
    { label: 'Adults who can read and write', value: '96.0%', source: 'UNESCO via World Bank, 2020' },
    { label: 'People using the internet', value: '72.8%', source: 'ITU via World Bank, 2024' },
    { label: 'Human Development Index', value: '0.728 — rank 113 of 193', source: 'UNDP Human Development Report, 2023' },
  ],

  // Most populous provinces, 2020 census (BPS), millions of people.
  provincesByPopulation: [
    { province: 'West Java', millions: 48.27 },
    { province: 'East Java', millions: 40.67 },
    { province: 'Central Java', millions: 36.52 },
    { province: 'North Sumatra', millions: 14.80 },
    { province: 'Banten', millions: 11.90 },
    { province: 'Jakarta', millions: 10.56 },
    { province: 'South Sulawesi', millions: 9.07 },
    { province: 'Lampung', millions: 9.01 },
    { province: 'South Sumatra', millions: 8.47 },
    { province: 'Riau', millions: 6.39 },
  ],

  // GDP in current US$ billions (World Bank, World Development Indicators).
  gdpUsdBillions: [
    { year: 2015, value: 860.9 },
    { year: 2016, value: 931.9 },
    { year: 2017, value: 1015.6 },
    { year: 2018, value: 1042.3 },
    { year: 2019, value: 1119.1 },
    { year: 2020, value: 1059.1 },
    { year: 2021, value: 1186.5 },
    { year: 2022, value: 1319.1 },
    { year: 2023, value: 1371.2 },
    { year: 2024, value: 1396.3 },
  ],

  // Real GDP growth, percent year on year (BPS).
  gdpGrowth: [
    { year: 2018, value: 5.17 },
    { year: 2019, value: 5.02 },
    { year: 2020, value: -2.07 },
    { year: 2021, value: 3.70 },
    { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 },
    { year: 2024, value: 5.03 },
  ],

  // Where GDP comes from: share of GDP by industry, 2024 (BPS, current prices).
  // Shares add to about 96%; the rest is taxes on products less subsidies.
  // "short" is the label the ranked chart uses where the full name would not fit.
  gdpByIndustry: [
    { industry: 'Manufacturing', share: 19.0 },
    { industry: 'Wholesale and retail trade', share: 13.1 },
    { industry: 'Agriculture, forestry and fishing', short: 'Agriculture & fishing', share: 12.6 },
    { industry: 'Construction', share: 10.1 },
    { industry: 'Mining and quarrying', share: 9.2 },
    { industry: 'Transport and warehousing', share: 6.1 },
    { industry: 'Information and communication', short: 'Information & comms', share: 4.3 },
    { industry: 'Financial services and insurance', short: 'Financial services', share: 4.2 },
    { industry: 'Public administration and defence', short: 'Public administration', share: 3.0 },
    { industry: 'Education', share: 2.8 },
    { industry: 'Accommodation and food service', short: 'Accommodation & food', share: 2.6 },
    { industry: 'Real estate', share: 2.4 },
    { industry: 'Other services', share: 2.1 },
    { industry: 'Business services', share: 1.9 },
    { industry: 'Health and social work', share: 1.3 },
    { industry: 'Electricity and gas', share: 1.0 },
    { industry: 'Water and waste management', share: 0.1 },
  ],

  economyIndicators: [
    { label: 'GDP at purchasing power parity', value: 'US$4.67 trillion', source: 'World Bank, 2024' },
    { label: 'GDP per person (PPP)', value: 'US$16,472', source: 'World Bank, 2024' },
    { label: 'Inflation (consumer prices, annual)', value: '1.57%', source: 'BPS, 2024' },
    { label: 'Household spending share of GDP', value: '54.0%', source: 'BPS, 2024' },
    { label: 'Java’s share of national GDP', value: '57.0%', source: 'BPS, 2024' },
    { label: 'Foreign direct investment', value: 'US$24.2 billion', source: 'World Bank, 2024' },
  ],

  // Poverty headcount rate, March of each year (BPS, Susenas).
  povertyRate: [
    { year: 2019, value: 9.41 },
    { year: 2020, value: 9.78 },
    { year: 2021, value: 10.14 },
    { year: 2022, value: 9.54 },
    { year: 2023, value: 9.36 },
    { year: 2024, value: 9.03 },
    { year: 2025, value: 8.47 },
  ],

  workIndicators: [
    { label: 'Open unemployment rate', value: '4.76%', detail: '7.28 million people', source: 'BPS Sakernas, February 2025' },
    { label: 'Labour force', value: '153.05 million', detail: 'People working or seeking work', source: 'BPS Sakernas, February 2025' },
    { label: 'People in work', value: '145.77 million', detail: 'Of whom 59.19 million in formal jobs', source: 'BPS Sakernas, February 2025' },
    { label: 'Informal workers', value: '59.4% of workers', detail: '86.58 million people', source: 'BPS Sakernas, February 2025' },
    { label: 'Average monthly wage (employees)', value: 'Rp3.27 million', detail: 'About US$200 at 2024 exchange rates', source: 'BPS Sakernas, August 2024' },
    { label: 'People below the poverty line', value: '23.85 million (8.47%)', detail: 'Poverty line: Rp609,160 per person per month', source: 'BPS Susenas, March 2025' },
    { label: 'Income inequality (Gini ratio)', value: '0.375', detail: '0 is perfectly equal, 1 is maximally unequal', source: 'BPS Susenas, March 2025' },
    { label: 'Extreme poverty', value: '0.85%', detail: 'Share of the population in extreme poverty', source: 'BPS Susenas, September 2025' },
  ],

  sources: [
    { name: 'BPS — Statistics Indonesia', what: 'Censuses and mid-year population projections; national accounts (GDP by industry and by spending, growth); Sakernas labour force survey; Susenas household survey (poverty, Gini).', years: '1971–2025' },
    { name: 'World Bank — World Development Indicators', what: 'GDP and GDP per person in US dollars and PPP, life expectancy, literacy, internet use, population density.', years: '2015–2024' },
    { name: 'UN Population Division — World Population Prospects 2024', what: 'Median age, fertility rate, urban share and the age structure estimates.', years: '2024' },
    { name: 'UNDP — Human Development Report 2025', what: 'Human Development Index value and rank for 2023.', years: '2023' },
  ],
};
