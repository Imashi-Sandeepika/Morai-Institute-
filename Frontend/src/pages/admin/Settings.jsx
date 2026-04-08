import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import api from '../../services/api'; // ADDED: use api.ts

const Settings = () => {
  // ADDED: Institute form state with real fields
  const [instituteForm, setInstituteForm] = useState({
    name:    '',
    contact: '',
    email:   '',
    website: '',
    address: ''
  });

  // ADDED: Bank accounts state (stored as JSON in institute or separate table)
  const [bankAccounts, setBankAccounts] = useState([
    { bank_name: '', account_number: '', account_name: '', branch: '' },
    { bank_name: '', account_number: '', account_name: '', branch: '' }
  ]);

  const [instituteId, setInstituteId] = useState(''); // ADDED
  const [loading,     setLoading]     = useState(true);  // ADDED
  const [saving,      setSaving]      = useState(false);  // ADDED

  // ADDED: Load existing institute data on mount
  useEffect(() => {
    const fetchInstituteData = async () => {
      try {
        console.log("Fetching institute data...");
        const res = await api.get('/institutes');
        console.log("Institutes response:", res.data);
        
        if (res.data.data.length > 0) {
          const institute = res.data.data[0];
          console.log("Institute loaded:", institute);
          setInstituteId(institute.id);

          // ADDED: populate form with real data
          setInstituteForm({
            name:    institute.name    || '',
            contact: institute.contact || '',
            email:   institute.email   || '',
            website: institute.website || '',
            address: institute.address || ''
          });

          // ADDED: load bank accounts if saved
          if (institute.bank_accounts) {
            try {
              const banks = typeof institute.bank_accounts === 'string'
                ? JSON.parse(institute.bank_accounts)
                : institute.bank_accounts;
              setBankAccounts(banks.length >= 2 ? banks : [
                banks[0] || { bank_name: '', account_number: '', account_name: '', branch: '' },
                banks[1] || { bank_name: '', account_number: '', account_name: '', branch: '' }
              ]);
            } catch (parseErr) {
              console.error('Error parsing bank accounts:', parseErr);
            }
          }
        }
      } catch (err) {
        console.error('Failed to load institute:', err.response?.data);
        toast.error('Failed to load institute settings');
      } finally {
        setLoading(false);
      }
    };
    fetchInstituteData();
  }, []);

  // ADDED: handle institute form field changes
  const handleInstituteChange = (e) => {
    setInstituteForm({ ...instituteForm, [e.target.name]: e.target.value });
  };

  // ADDED: handle bank account field changes
  const handleBankChange = (index, e) => {
    const updated = [...bankAccounts];
    updated[index] = { ...updated[index], [e.target.name]: e.target.value };
    setBankAccounts(updated);
  };

  // ADDED: save all settings
  const handleSave = async () => {
    if (!instituteId) {
      toast.error('No institute found!');
      return;
    }

    setSaving(true);
    try {
      console.log("Saving settings for institute:", instituteId);
      console.log("Form data:", instituteForm);
      console.log("Bank accounts:", bankAccounts);

      // ADDED: update institute with all settings
      const response = await api.put(`/institutes/${instituteId}`, {
        name:          instituteForm.name,
        contact:       instituteForm.contact,
        email:         instituteForm.email,
        address:       instituteForm.address,
        website:       instituteForm.website,
        bank_accounts: JSON.stringify(bankAccounts) // save bank accounts as JSON
      });

      console.log("Save response:", response.data);
      toast.success('Settings saved successfully!');
    } catch (err) {
      console.error('Save error:', err.response?.data);
      toast.error(err.response?.data?.message || 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="h-full flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="space-y-10 fade-in pb-16 w-full max-w-6xl mx-auto">

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-[34px] font-[1000] text-gray-900 tracking-tight leading-none mb-2">
          Settings
        </h1>
        <p className="text-gray-400 font-[800] text-[15px] uppercase tracking-wider">
          Manage your institute settings
        </p>
      </div>

      {/* Institute Details Card */}
      <div className="bg-white rounded-[32px] p-10 lg:p-14 shadow-[0px_10px_40px_rgba(0,0,0,0.03)] border border-gray-50">
        <h2 className="text-[18px] font-[1000] text-gray-900 mb-8 uppercase tracking-tight">
          Institute Details
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">

          {/* Institute Name — ADDED: name + value + onChange */}
          <div className="space-y-3">
            <label className="block text-[14px] font-[1000] text-gray-900 ml-1">
              Institute Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter Institute Name"
              value={instituteForm.name}
              onChange={handleInstituteChange}
              className="w-full bg-white border border-gray-200 rounded-[14px] py-4 px-6 font-bold text-[14px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm placeholder-gray-300"
            />
          </div>

          {/* Phone Number — ADDED: name="contact" matches backend */}
          <div className="space-y-3">
            <label className="block text-[14px] font-[1000] text-gray-900 ml-1">
              Phone Number
            </label>
            <input
              type="tel"
              name="contact"
              placeholder="Enter Phone Number"
              value={instituteForm.contact}
              onChange={handleInstituteChange}
              className="w-full bg-white border border-gray-200 rounded-[14px] py-4 px-6 font-bold text-[14px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm placeholder-gray-300"
            />
          </div>

          {/* Email — ADDED: name + value + onChange */}
          <div className="space-y-3">
            <label className="block text-[14px] font-[1000] text-gray-900 ml-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter Email"
              value={instituteForm.email}
              onChange={handleInstituteChange}
              className="w-full bg-white border border-gray-200 rounded-[14px] py-4 px-6 font-bold text-[14px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm placeholder-gray-300"
            />
          </div>

          {/* Website — ADDED: name + value + onChange (not in backend, UI only) */}
          <div className="space-y-3">
            <label className="block text-[14px] font-[1000] text-gray-900 ml-1">
              Website
            </label>
            <input
              type="text"
              name="website"
              placeholder="Enter Website Link"
              value={instituteForm.website}
              onChange={handleInstituteChange}
              className="w-full bg-white border border-gray-200 rounded-[14px] py-4 px-6 font-bold text-[14px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm placeholder-gray-300"
            />
          </div>

          {/* Address — ADDED: name + value + onChange */}
          <div className="md:col-span-2 space-y-3">
            <label className="block text-[14px] font-[1000] text-gray-900 ml-1">
              Address
            </label>
            <textarea
              rows="4"
              name="address"
              placeholder="Enter Address ...."
              value={instituteForm.address}
              onChange={handleInstituteChange}
              className="w-full bg-white border border-gray-200 rounded-[20px] py-5 px-7 font-bold text-[14px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm placeholder-gray-300 resize-none"
            />
          </div>

        </div>
      </div>

      {/* Payment Settings Section */}
      <div className="space-y-8">
        <h2 className="text-[20px] font-[1000] text-gray-900 ml-1 uppercase tracking-tight">
          Payment Settings - Bank Accounts
        </h2>

        {/* Bank Account 1 — ADDED: connected to bankAccounts[0] state */}
        <div className="bg-white rounded-[32px] p-10 lg:p-14 shadow-[0px_10px_40px_rgba(0,0,0,0.03)] border border-gray-50">
          <h3 className="text-[16px] font-[1000] text-gray-900 mb-8 ml-1">
            Bank Account 1
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            <div className="space-y-3">
              <label className="block text-[14px] font-[1000] text-gray-900 ml-1">Bank Name</label>
              <input
                type="text"
                name="bank_name"
                placeholder="e.g. Bank of Ceylon (BOC)"
                value={bankAccounts[0].bank_name}
                onChange={(e) => handleBankChange(0, e)}
                className="w-full bg-white border border-gray-200 rounded-[14px] py-4 px-6 font-bold text-[14px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm"
              />
            </div>
            <div className="space-y-3">
              <label className="block text-[14px] font-[1000] text-gray-900 ml-1">Account Number</label>
              <input
                type="text"
                name="account_number"
                placeholder="Enter Account Number"
                value={bankAccounts[0].account_number}
                onChange={(e) => handleBankChange(0, e)}
                className="w-full bg-white border border-gray-200 rounded-[14px] py-4 px-6 font-bold text-[14px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm"
              />
            </div>
            <div className="space-y-3">
              <label className="block text-[14px] font-[1000] text-gray-900 ml-1">Account Name</label>
              <input
                type="text"
                name="account_name"
                placeholder="Enter Account Name"
                value={bankAccounts[0].account_name}
                onChange={(e) => handleBankChange(0, e)}
                className="w-full bg-white border border-gray-200 rounded-[14px] py-4 px-6 font-bold text-[14px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm"
              />
            </div>
            <div className="space-y-3">
              <label className="block text-[14px] font-[1000] text-gray-900 ml-1">Branch</label>
              <input
                type="text"
                name="branch"
                placeholder="Enter Branch Name"
                value={bankAccounts[0].branch}
                onChange={(e) => handleBankChange(0, e)}
                className="w-full bg-white border border-gray-200 rounded-[14px] py-4 px-6 font-bold text-[14px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm"
              />
            </div>
          </div>
        </div>

        {/* Bank Account 2 — ADDED: connected to bankAccounts[1] state */}
        <div className="bg-white rounded-[32px] p-10 lg:p-14 shadow-[0px_10px_40px_rgba(0,0,0,0.03)] border border-gray-50">
          <h3 className="text-[16px] font-[1000] text-gray-900 mb-8 ml-1">
            Bank Account 2
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            <div className="space-y-3">
              <label className="block text-[14px] font-[1000] text-gray-900 ml-1">Bank Name</label>
              <input
                type="text"
                name="bank_name"
                placeholder="e.g. Hatton National Bank (HNB)"
                value={bankAccounts[1].bank_name}
                onChange={(e) => handleBankChange(1, e)}
                className="w-full bg-white border border-gray-200 rounded-[14px] py-4 px-6 font-bold text-[14px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm"
              />
            </div>
            <div className="space-y-3">
              <label className="block text-[14px] font-[1000] text-gray-900 ml-1">Account Number</label>
              <input
                type="text"
                name="account_number"
                placeholder="Enter Account Number"
                value={bankAccounts[1].account_number}
                onChange={(e) => handleBankChange(1, e)}
                className="w-full bg-white border border-gray-200 rounded-[14px] py-4 px-6 font-bold text-[14px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm"
              />
            </div>
            <div className="space-y-3">
              <label className="block text-[14px] font-[1000] text-gray-900 ml-1">Account Name</label>
              <input
                type="text"
                name="account_name"
                placeholder="Enter Account Name"
                value={bankAccounts[1].account_name}
                onChange={(e) => handleBankChange(1, e)}
                className="w-full bg-white border border-gray-200 rounded-[14px] py-4 px-6 font-bold text-[14px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm"
              />
            </div>
            <div className="space-y-3">
              <label className="block text-[14px] font-[1000] text-gray-900 ml-1">Branch</label>
              <input
                type="text"
                name="branch"
                placeholder="Enter Branch Name"
                value={bankAccounts[1].branch}
                onChange={(e) => handleBankChange(1, e)}
                className="w-full bg-white border border-gray-200 rounded-[14px] py-4 px-6 font-bold text-[14px] text-gray-800 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/50 shadow-sm"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Save Button — ADDED: connected to handleSave */}
      <div className="flex justify-end pt-4">
        <button
          onClick={handleSave}
          disabled={saving}
          className="bg-[#3b82f6] hover:bg-blue-600 text-white px-16 py-4 rounded-[18px] text-[18px] font-[1000] shadow-xl transition-all transform hover:scale-[1.02] active:scale-95 disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save All Settings'}
        </button>
      </div>

    </div>
  );
};

export default Settings;