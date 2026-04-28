export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { name, category, description, address, phone, email, website, facebook, priceRange, licenseNumber, ownerName } = req.body;

  if (!name || !category || !description || !address || !phone || !email || !licenseNumber || !ownerName) {
    return res.status(400).json({ message: 'Please fill in all required fields.' });
  }

  try {
    const Airtable = require('airtable');
    const base = new Airtable({ apiKey: process.env.AIRTABLE_API_KEY }).base(process.env.AIRTABLE_BASE_ID);

    await base('Listings').create({
      Name: name,
      Category: category,
      Description: description,
      Address: address,
      Phone: phone,
      Email: email,
      Website: website || '',
      Facebook: facebook || '',
      'Price Range': priceRange || '',
      'License Number': licenseNumber,
      'Owner Name': ownerName,
      Status: 'Pending',
      'Submitted At': new Date().toISOString(),
    });

    return res.status(200).json({ message: 'Application submitted successfully.' });
  } catch (error) {
    console.error('Airtable error:', error);
    return res.status(500).json({ message: 'Failed to submit application. Please try again.' });
  }
}
