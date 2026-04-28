const Airtable = require('airtable');

const base = new Airtable({
  apiKey: process.env.AIRTABLE_API_KEY,
}).base(process.env.AIRTABLE_BASE_ID);

export async function getApprovedListings(category) {
  const records = [];

  const filterFormula = category
    ? `AND({Status}="Approved", {Category}="${category}")`
    : `{Status}="Approved"`;

  await base('Listings')
    .select({
      filterByFormula: filterFormula,
      sort: [{ field: 'Name', direction: 'asc' }],
    })
    .eachPage((pageRecords, fetchNextPage) => {
      pageRecords.forEach((record) => {
        records.push({
          id: record.id,
          name: record.get('Name') || '',
          category: record.get('Category') || '',
          description: record.get('Description') || '',
          address: record.get('Address') || '',
          phone: record.get('Phone') || '',
          email: record.get('Email') || '',
          website: record.get('Website') || '',
          facebook: record.get('Facebook') || '',
          priceRange: record.get('Price Range') || '',
          image: record.get('Image URL') || '',
          verified: record.get('Status') === 'Approved',
        });
      });
      fetchNextPage();
    });

  return records;
}

export async function submitApplication(data) {
  const record = await base('Listings').create({
    Name: data.name,
    Category: data.category,
    Description: data.description,
    Address: data.address,
    Phone: data.phone,
    Email: data.email,
    Website: data.website || '',
    Facebook: data.facebook || '',
    'Price Range': data.priceRange || '',
    Status: 'Pending',
    'Submitted At': new Date().toISOString(),
  });

  return record;
}
