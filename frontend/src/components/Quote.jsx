import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarIcon, Upload, Send } from 'lucide-react';
import { format } from 'date-fns';
import axios from 'axios';

const Quote = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    service_address: '',
    preferred_date: null,
    preferred_time: '',
    job_types: [],
    job_description: '',
    how_heard: '',
    consent_contact: false,
  });
  const [files, setFiles] = useState([]);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const jobTypesOptions = [
    'Hot Tub Demolition & Removal',
    'Furniture Removal',
    'Appliance/Fridge Removal',
    'Tree & Yard Debris',
    'Whole-House Cleanouts',
    'Construction Debris',
    'Other',
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleDateChange = (date) => {
    setFormData({ ...formData, preferred_date: date });
  };

  const handleTimeChange = (value) => {
    setFormData({ ...formData, preferred_time: value });
  };

  const handleJobTypeChange = (jobType) => {
    const newJobTypes = formData.job_types.includes(jobType)
      ? formData.job_types.filter((type) => type !== jobType)
      : [...formData.job_types, jobType];
    setFormData({ ...formData, job_types: newJobTypes });
  };

  const handleFileChange = (e) => {
    setFiles([...e.target.files]);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.full_name) newErrors.full_name = 'Full name is required.';
    if (!formData.email) newErrors.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid.';
    if (!formData.phone) newErrors.phone = 'Phone number is required.';
    if (!formData.service_address) newErrors.service_address = 'Service address is required.';
    if (formData.job_types.length === 0) newErrors.job_types = 'Please select at least one job type.';
    if (!formData.consent_contact) newErrors.consent_contact = 'You must agree to be contacted.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const apiEndpoint = 'http://localhost:5000/api/leads';
      const payload = {
        ...formData,
        preferred_date: formData.preferred_date ? format(formData.preferred_date, 'yyyy-MM-dd') : null,
      };
      
      const response = await axios.post(apiEndpoint, payload);

      if (response.status === 201) {
        setSubmitStatus({ success: true, message: response.data.message, lead_id: response.data.lead_id });
        // Reset form
        setFormData({
          full_name: '',
          email: '',
          phone: '',
          service_address: '',
          preferred_date: null,
          preferred_time: '',
          job_types: [],
          job_description: '',
          how_heard: '',
          consent_contact: false,
        });
        setFiles([]);
      } else {
        setSubmitStatus({ success: false, message: 'An unexpected error occurred.' });
      }
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to submit your request. Please try again later.';
      setSubmitStatus({ success: false, message: errorMessage });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="quote" className="section-padding bg-white">
      <div className="container-max">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-brand-charcoal mb-6">Get Your Fast, Free Quote</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Fill out the form below, or text photos for an even faster estimate. We'll get back to you within hours!
          </p>
        </div>

        {submitStatus ? (
          <div className={`p-8 rounded-lg text-center ${submitStatus.success ? 'bg-green-100 border-green-500' : 'bg-red-100 border-red-500'} border`}>
            <h3 className={`text-2xl font-bold ${submitStatus.success ? 'text-green-800' : 'text-red-800'}`}>
              {submitStatus.success ? 'Thank You!' : 'Submission Failed'}
            </h3>
            <p className={`mt-4 text-lg ${submitStatus.success ? 'text-green-700' : 'text-red-700'}`}>
              {submitStatus.message}
            </p>
            {submitStatus.success && submitStatus.lead_id && (
              <p className="mt-2 text-sm text-green-600">Your Lead ID is: <strong>{submitStatus.lead_id}</strong></p>
            )}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-4xl mx-auto bg-brand-gray p-8 rounded-2xl shadow-lg border border-gray-200">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div>
                <label htmlFor="full_name" className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <Input id="full_name" name="full_name" value={formData.full_name} onChange={handleInputChange} placeholder="John Doe" required />
                {errors.full_name && <p className="text-red-500 text-sm mt-1">{errors.full_name}</p>}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                <Input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} placeholder="you@example.com" required />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleInputChange} placeholder="(702) 555-1234" required />
                {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
              </div>

              {/* Service Address */}
              <div>
                <label htmlFor="service_address" className="block text-sm font-medium text-gray-700 mb-1">Service Address *</label>
                <Input id="service_address" name="service_address" value={formData.service_address} onChange={handleInputChange} placeholder="123 Main St, Las Vegas, NV 89101" required />
                {errors.service_address && <p className="text-red-500 text-sm mt-1">{errors.service_address}</p>}
              </div>

              {/* Preferred Date (Optional) */}
              <div className="relative">
                <label htmlFor="preferred_date" className="block text-sm font-medium text-gray-700 mb-1">Preferred Date (Optional)</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={`w-full justify-start text-left font-normal ${!formData.preferred_date && "text-muted-foreground"}`}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {formData.preferred_date ? format(formData.preferred_date, "PPP") : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={formData.preferred_date}
                      onSelect={handleDateChange}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Preferred Time (Optional) */}
              <div>
                <label htmlFor="preferred_time" className="block text-sm font-medium text-gray-700 mb-1">Preferred Time (Optional)</label>
                <Select onValueChange={handleTimeChange} value={formData.preferred_time}>
                  <SelectTrigger>
                    <SelectValue placeholder="Any Time" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Any">Any Time</SelectItem>
                    <SelectItem value="Morning">Morning (8am-12pm)</SelectItem>
                    <SelectItem value="Afternoon">Afternoon (12pm-5pm)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Job Type */}
            <div className="mt-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">What services do you need? *</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {jobTypesOptions.map((jobType) => (
                  <div key={jobType} className="flex items-center space-x-2">
                    <Checkbox 
                      id={jobType}
                      checked={formData.job_types.includes(jobType)}
                      onCheckedChange={() => handleJobTypeChange(jobType)}
                    />
                    <label htmlFor={jobType} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                      {jobType}
                    </label>
                  </div>
                ))}
              </div>
              {errors.job_types && <p className="text-red-500 text-sm mt-1">{errors.job_types}</p>}
            </div>

            {/* Job Description */}
            <div className="mt-6">
              <label htmlFor="job_description" className="block text-sm font-medium text-gray-700 mb-1">Description of Job (Optional)</label>
              <Textarea id="job_description" name="job_description" value={formData.job_description} onChange={handleInputChange} placeholder="Tell us about your junk. e.g., 'Old couch and mattress in the garage.'" />
            </div>

            {/* Upload Photos */}
            <div className="mt-6">
              <label htmlFor="photos" className="block text-sm font-medium text-gray-700 mb-1">Upload Photos (Optional, up to 6)</label>
              <div className="flex items-center justify-center w-full">
                <label htmlFor="dropzone-file" className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-8 h-8 mb-3 text-gray-500" />
                    <p className="mb-2 text-sm text-gray-500"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                    <p className="text-xs text-gray-500">PNG, JPG, HEIC (MAX. 10MB each)</p>
                  </div>
                  <input id="dropzone-file" type="file" className="hidden" onChange={handleFileChange} multiple accept="image/png, image/jpeg, image/heic" />
                </label>
              </div>
              {files.length > 0 && (
                <div className="mt-2 text-sm text-gray-600">
                  {files.length} file(s) selected: {Array.from(files).map(f => f.name).join(', ')}
                </div>
              )}
            </div>

            {/* Consent Checkbox */}
            <div className="mt-6 flex items-start space-x-3">
              <Checkbox id="consent_contact" checked={formData.consent_contact} onCheckedChange={(checked) => setFormData({...formData, consent_contact: checked})} />
              <div className="grid gap-1.5 leading-none">
                <label htmlFor="consent_contact" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  I agree to be contacted by email & SMS regarding my request. *
                </label>
                <p className="text-sm text-muted-foreground">
                  We respect your privacy and will only contact you about your service request.
                </p>
              </div>
            </div>
            {errors.consent_contact && <p className="text-red-500 text-sm mt-1">{errors.consent_contact}</p>}

            {/* Submit Button */}
            <div className="mt-8 text-center">
              <Button type="submit" className="btn-accent text-lg px-12 py-6 h-auto" disabled={isSubmitting}>
                {isSubmitting ? 'Submitting...' : 
                  <>
                    <Send size={20} className="mr-3" />
                    Submit My Request
                  </>
                }
              </Button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};

export default Quote;
