import React from 'react';

const User = ({ user }) => {
    const {
        firstName,
        lastName,
        username,
        age,
        gender,
        email,
        phone,
        image,
        university,
        bloodGroup,
        role,
        address,
        company
    } = user;

    return (
        <div className="max-w-md w-96 mx-auto bg-slate-300 shadow-xl rounded-2xl p-6 border hover:shadow-2xl transition">

            {/* Profile */}
            <div className="flex items-center gap-4 mb-4">
                <img
                    src={image}
                    alt={firstName}
                    className="w-16 h-16 rounded-full border"
                />

                <div>
                    <h2 className="text-xl text-black font-bold">
                        {firstName} {lastName}
                    </h2>
                    <p className="text-gray-500">@{username}</p>
                    <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                        {role}
                    </span>
                </div>
            </div>

            {/* Basic Info */}
            <div className="text-sm text-gray-600 space-y-1 mb-4">
                <p><span className="font-semibold">Age:</span> {age}</p>
                <p><span className="font-semibold">Gender:</span> {gender}</p>
                <p><span className="font-semibold">Blood Group:</span> {bloodGroup}</p>
            </div>

            {/* Contact */}
            <div className="text-sm text-gray-600 space-y-1 mb-4">
                <p>📧 {email}</p>
                <p>📞 {phone}</p>
            </div>

            {/* Education & Company */}
            <div className="text-sm text-gray-700 space-y-2 mb-4">
                <p>
                    🎓 <span className="font-medium">{university}</span>
                </p>

                <p>
                    💼 {company.title} at{" "}
                    <span className="font-medium">{company.name}</span>
                </p>
            </div>

            {/* Address */}
            <div className="text-sm text-gray-500 border-t pt-3">
                📍 {address.city}, {address.state}, {address.country}
            </div>
        </div>
    );
};

export default User;