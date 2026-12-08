import React, { useState } from 'react';
import { AlertCircle, Mail, MessageCircle } from 'lucide-react';
import Button from './Button';
import { companyContact } from '../../data/homeData';

/**
 * Validated corporate enquiry form supporting both Contact and Private Label field sets.
 */
export default function EnquiryForm({
  mode = 'contact',
  submitLabel = 'Submit Enquiry',
  initialSubject = '',
}) {
  const isPrivateLabel = mode === 'private-label';

  const [values, setValues] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    businessType: 'Hotels & Resorts',
    subject: initialSubject,
    productCategory: 'Ready-to-Cook Gravies',
    expectedQuantity: '',
    packagingRequirements: '',
    developmentRequirements: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [prepared, setPrepared] = useState(false);

  const validate = () => {
    const next = {};
    if (!values.company.trim()) next.company = 'Company name is required.';
    if (!values.name.trim()) next.name = isPrivateLabel ? 'Contact person is required.' : 'Name is required.';
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      next.email = 'Please enter a valid business email.';
    }
    if (!values.phone.trim()) next.phone = 'Phone number is required.';
    if (!isPrivateLabel && !values.message.trim()) next.message = 'Please enter your enquiry message.';
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setPrepared(true);
  };

  const handleChange = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const mailtoBody = encodeURIComponent(
    `Name: ${values.name}\nCompany: ${values.company}\nEmail: ${values.email}\nPhone: ${values.phone}\nBusiness Type: ${values.businessType}\n${
      isPrivateLabel
        ? `Category: ${values.productCategory}\nExpected Quantity: ${values.expectedQuantity}\nPackaging: ${values.packagingRequirements}\nDevelopment: ${values.developmentRequirements}\n`
        : `Subject: ${values.subject}\n`
    }Message: ${values.message}`
  );

  if (prepared) {
    return (
      <div className="border border-[#B69A63] bg-[#F7F5F0] p-6">
        <div className="flex items-start gap-3">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#741B20]" />
          <div>
            <h3 className="text-[16px] font-semibold text-[#292725]">
              Enquiry Prepared (Backend Integration Pending)
            </h3>
            <p className="mt-2 text-[13.5px] leading-[1.65] text-[#5C5752]">
              Your details have been validated locally, but automated server delivery is not yet connected. To send this enquiry directly to the Foodverse Global team right now, use one of the direct channels below:
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={`mailto:${companyContact.email}?subject=${encodeURIComponent(
                  isPrivateLabel
                    ? `Private Label Enquiry - ${values.company}`
                    : values.subject || `Business Enquiry - ${values.company}`
                )}&body=${mailtoBody}`}
                className="inline-flex items-center gap-2 rounded-[3px] bg-[#741B20] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#5B1418]"
              >
                <Mail className="h-4 w-4" />
                Send via Email Client
              </a>
              <a
                href={`https://wa.me/918421299974?text=${mailtoBody}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-[3px] bg-[#38651C] px-4 py-2 text-[13px] font-medium text-white hover:bg-[#2C5015]"
              >
                <MessageCircle className="h-4 w-4" />
                Send via WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setPrepared(false)}
                className="px-3 py-2 text-[13px] font-medium text-[#5C5752] hover:text-[#292725] cursor-pointer"
              >
                Edit Details
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-[12px] font-medium text-[#292725]">
            {isPrivateLabel ? 'Contact Person *' : 'Name *'}
          </label>
          <input
            type="text"
            value={values.name}
            onChange={handleChange('name')}
            placeholder="Full name"
            className="mt-1 w-full rounded-[3px] border border-[#E5E0D8] bg-white px-3 py-2 text-[13.5px] focus:border-[#741B20] focus:outline-none"
          />
          {errors.name && <p className="mt-1 text-[11.5px] text-[#741B20]">{errors.name}</p>}
        </div>

        <div>
          <label className="block text-[12px] font-medium text-[#292725]">
            Company Name *
          </label>
          <input
            type="text"
            value={values.company}
            onChange={handleChange('company')}
            placeholder="Company / Brand name"
            className="mt-1 w-full rounded-[3px] border border-[#E5E0D8] bg-white px-3 py-2 text-[13.5px] focus:border-[#741B20] focus:outline-none"
          />
          {errors.company && <p className="mt-1 text-[11.5px] text-[#741B20]">{errors.company}</p>}
        </div>

        <div>
          <label className="block text-[12px] font-medium text-[#292725]">
            Business Email *
          </label>
          <input
            type="email"
            value={values.email}
            onChange={handleChange('email')}
            placeholder="name@company.com"
            className="mt-1 w-full rounded-[3px] border border-[#E5E0D8] bg-white px-3 py-2 text-[13.5px] focus:border-[#741B20] focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-[11.5px] text-[#741B20]">{errors.email}</p>}
        </div>

        <div>
          <label className="block text-[12px] font-medium text-[#292725]">
            Phone Number *
          </label>
          <input
            type="tel"
            value={values.phone}
            onChange={handleChange('phone')}
            placeholder="+91 ..."
            className="mt-1 w-full rounded-[3px] border border-[#E5E0D8] bg-white px-3 py-2 text-[13.5px] focus:border-[#741B20] focus:outline-none"
          />
          {errors.phone && <p className="mt-1 text-[11.5px] text-[#741B20]">{errors.phone}</p>}
        </div>

        <div>
          <label className="block text-[12px] font-medium text-[#292725]">
            Business Type
          </label>
          <select
            value={values.businessType}
            onChange={handleChange('businessType')}
            className="mt-1 w-full rounded-[3px] border border-[#E5E0D8] bg-white px-3 py-2 text-[13.5px] focus:border-[#741B20] focus:outline-none"
          >
            <option>Hotels &amp; Resorts</option>
            <option>Restaurant / QSR / Cloud Kitchen</option>
            <option>Catering &amp; Institutions</option>
            <option>Distributor / Retail / FMCG</option>
            <option>Private Label / Export Brand</option>
          </select>
        </div>

        {isPrivateLabel ? (
          <div>
            <label className="block text-[12px] font-medium text-[#292725]">
              Product Category
            </label>
            <select
              value={values.productCategory}
              onChange={handleChange('productCategory')}
              className="mt-1 w-full rounded-[3px] border border-[#E5E0D8] bg-white px-3 py-2 text-[13.5px] focus:border-[#741B20] focus:outline-none"
            >
              <option>Ready-to-Cook Gravies</option>
              <option>Regional Gravies</option>
              <option>Heat &amp; Eat Meals</option>
              <option>Jain Food Solutions</option>
              <option>Rice, Khichdi &amp; Biryani Bases</option>
              <option>Marinades, Chutneys &amp; Sauces</option>
              <option>Sweets &amp; Premixes</option>
            </select>
          </div>
        ) : (
          <div>
            <label className="block text-[12px] font-medium text-[#292725]">
              Enquiry Subject
            </label>
            <input
              type="text"
              value={values.subject}
              onChange={handleChange('subject')}
              placeholder="e.g. Bulk 1 kg Gravy Supply"
              className="mt-1 w-full rounded-[3px] border border-[#E5E0D8] bg-white px-3 py-2 text-[13.5px] focus:border-[#741B20] focus:outline-none"
            />
          </div>
        )}
      </div>

      {isPrivateLabel && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-[12px] font-medium text-[#292725]">
              Expected Quantity
            </label>
            <input
              type="text"
              value={values.expectedQuantity}
              onChange={handleChange('expectedQuantity')}
              placeholder="e.g. 500 kg / month"
              className="mt-1 w-full rounded-[3px] border border-[#E5E0D8] bg-white px-3 py-2 text-[13.5px] focus:border-[#741B20] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[12px] font-medium text-[#292725]">
              Packaging Requirements
            </label>
            <input
              type="text"
              value={values.packagingRequirements}
              onChange={handleChange('packagingRequirements')}
              placeholder="e.g. 250g retail pouch or 1 kg HoReCa"
              className="mt-1 w-full rounded-[3px] border border-[#E5E0D8] bg-white px-3 py-2 text-[13.5px] focus:border-[#741B20] focus:outline-none"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[12px] font-medium text-[#292725]">
              Product Development Requirements
            </label>
            <input
              type="text"
              value={values.developmentRequirements}
              onChange={handleChange('developmentRequirements')}
              placeholder="Custom spice profile, Jain formulation, or standard SKU adaptation"
              className="mt-1 w-full rounded-[3px] border border-[#E5E0D8] bg-white px-3 py-2 text-[13.5px] focus:border-[#741B20] focus:outline-none"
            />
          </div>
        </div>
      )}

      <div>
        <label className="block text-[12px] font-medium text-[#292725]">
          {isPrivateLabel ? 'Additional Message' : 'Message *'}
        </label>
        <textarea
          rows={4}
          value={values.message}
          onChange={handleChange('message')}
          placeholder="Share your target markets, timeline, or product questions..."
          className="mt-1 w-full rounded-[3px] border border-[#E5E0D8] bg-white px-3 py-2 text-[13.5px] focus:border-[#741B20] focus:outline-none"
        />
        {errors.message && <p className="mt-1 text-[11.5px] text-[#741B20]">{errors.message}</p>}
      </div>

      <div className="pt-1">
        <Button type="submit" variant="primary" size="lg">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
