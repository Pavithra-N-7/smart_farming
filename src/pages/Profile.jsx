import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Sprout, Droplets, User } from 'lucide-react';

export default function Profile() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        district: '',
        landSize: '',
        soilType: '',
        waterSource: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        localStorage.setItem('farmerProfile', JSON.stringify(formData));
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full mx-auto space-y-8">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                        Complete your Profile
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        Help us provide better recommendations for your farm.
                    </p>
                </div>
                <form className="mt-8 space-y-6 bg-white p-8 rounded-lg shadow" onSubmit={handleSubmit}>
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700">Full Name</label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <User className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    type="text"
                                    name="name"
                                    id="name"
                                    required
                                    className="focus:ring-green-500 focus:border-green-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-2 border"
                                    placeholder="Farmer's Name"
                                    value={formData.name}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="district" className="block text-sm font-medium text-gray-700">District</label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <MapPin className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    type="text"
                                    name="district"
                                    id="district"
                                    required
                                    className="focus:ring-green-500 focus:border-green-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-2 border"
                                    placeholder="Your District"
                                    value={formData.district}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="landSize" className="block text-sm font-medium text-gray-700">Land Size (Acres)</label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Sprout className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    type="number"
                                    name="landSize"
                                    id="landSize"
                                    required
                                    className="focus:ring-green-500 focus:border-green-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md py-2 border"
                                    placeholder="Total Land Size"
                                    value={formData.landSize}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="soilType" className="block text-sm font-medium text-gray-700">Soil Type</label>
                            <select
                                id="soilType"
                                name="soilType"
                                required
                                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md border"
                                value={formData.soilType}
                                onChange={handleChange}
                            >
                                <option value="">Select Soil Type</option>
                                <option value="black">Black Soil</option>
                                <option value="red">Red Soil</option>
                                <option value="alluvial">Alluvial Soil</option>
                                <option value="loamy">Loamy Soil</option>
                            </select>
                        </div>

                        <div>
                            <label htmlFor="waterSource" className="block text-sm font-medium text-gray-700">Water Source</label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Droplets className="h-5 w-5 text-gray-400" />
                                </div>
                                <select
                                    id="waterSource"
                                    name="waterSource"
                                    required
                                    className="block w-full pl-10 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md border"
                                    value={formData.waterSource}
                                    onChange={handleChange}
                                >
                                    <option value="">Select Water Source</option>
                                    <option value="rainfed">Rainfed</option>
                                    <option value="irrigation">Irrigation</option>
                                    <option value="canal">Canal</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
                        >
                            Save Profile
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
