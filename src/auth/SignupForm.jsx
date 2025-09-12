import { useState } from "react";
import ReusableInput from "../component/ReusableInput";
import { ToastContainer, toast } from 'react-toastify';

const SignupForm = () => {
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        password: "",
        bio: "",
        gender: "",
        hobbies: [],
        terms: false,
        dob: "",
        country: "",
        resume: null,
    });

    const [errors, setErrors] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const fields = [
        { type: "text", name: "fullName", label: "Full Name" },
        { type: "email", name: "email", label: "Email" },
        { type: "password", name: "password", label: "Password" },
        { type: "textarea", name: "bio", label: "Bio" },
        {
            type: "radio",
            name: "gender",
            label: "Gender",
            options: [
                { label: "Male", value: "male" },
                { label: "Female", value: "female" },
            ],
        },
        {
            type: "checkbox-group",
            name: "hobbies",
            label: "Hobbies",
            options: [
                { label: "Reading", value: "reading" },
                { label: "Sports", value: "sports" },
                { label: "Music", value: "music" },
            ],
        },
        { type: "date", name: "dob", label: "Date of Birth" },
        {
            type: "select",
            name: "country",
            label: "Country",
            options: [
                { label: "India", value: "india" },
                { label: "USA", value: "usa" },
                { label: "UK", value: "uk" },
            ],
        },
        { type: "file", name: "resume", label: "Upload Resume" },
        { type: "checkbox", name: "terms", label: "Accept Terms" },
    ];

    const validate = () => {
        let newErrors = {};

        if (!formData.fullName.trim())
            newErrors.fullName = "Full Name is required";

        if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
            newErrors.email = "Invalid email address";

        if (formData.password.length < 6)
            newErrors.password = "Password must be at least 6 characters";

        if (!formData.bio.trim())
            newErrors.bio = "Bio is required";

        if (!formData.gender)
            newErrors.gender = "Please select gender";

        if (formData.hobbies.length === 0)
            newErrors.hobbies = "Please select at least one hobby";

        if (!formData.dob)
            newErrors.dob = "Date of Birth is required";

        if (!formData.country)
            newErrors.country = "Please select your country";

        if (!formData.resume)
            newErrors.resume = "Please upload your resume";

        if (!formData.terms)
            newErrors.terms = "You must accept the terms";

        return newErrors;
    };


    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;
        if (type === "checkbox" && name === "terms") {
            setFormData({ ...formData, [name]: checked });
        } else if (type === "checkbox") {
            setFormData((prev) => {
                const newValues = prev.hobbies.includes(value)
                    ? prev.hobbies.filter((h) => h !== value)
                    : [...prev.hobbies, value];
                return { ...prev, hobbies: newValues };
            });
        } else if (type === "file") {
            setFormData({ ...formData, [name]: files[0] });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate();
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) {
            setSubmitted(true);
            toast.success("Form Submitted");

            console.log("Form Submitted:", {
                ...formData,
                resume: formData.resume ? formData.resume.name : null,
            });
        }
    };

    return (
        <div className="max-w-2xl mx-auto mt-12 p-8 bg-white shadow-lg rounded-xl">
            <h2 className="text-3xl font-bold text-center text-blue-600 mb-6">
                Signup Form
            </h2>

            {submitted && (
                <div className="p-3 mb-6 text-green-700 bg-green-100 border rounded-lg text-center">
                    Form submitted successfully!
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                {fields.map((field) => (
                    <ReusableInput
                        key={field.name}
                        {...field}
                        value={formData[field.name]}
                        onChange={handleChange}
                        error={errors[field.name]}
                    />
                ))}

                <button
                    type="submit"
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg shadow-md transition cursor-pointer"
                >
                    Submit
                </button>
            </form>

            {submitted && (
                <div className="mt-6">
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">
                        Submitted Data:
                    </h3>
                    <pre className="p-4 bg-gray-100 rounded-lg text-sm overflow-x-auto">
                        {JSON.stringify(
                            {
                                ...formData,
                                resume: formData.resume ? formData.resume.name : null,
                            },
                            null,
                            2
                        )}
                    </pre>
                </div>
            )}
            <ToastContainer />

        </div>
    );
};

export default SignupForm;
