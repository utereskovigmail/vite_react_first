import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters").max(255, "Your name is too long"),
    email: z.string().email("Invalid email"),
    image: z
        .custom<FileList>((v) => v instanceof FileList, { message: "Image is required" })
        .refine((files) => files && files.length > 0, "Image is required")
        .refine((files) => !files?.[0] || files[0].size <= 2 * 1024 * 1024, "Max file size is 2MB"),
});

type FormValues = z.infer<typeof schema>;

function Homework() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<FormValues>({
        resolver: zodResolver(schema),
        mode: "onChange",
        defaultValues: { name: "", email: "" },
    });

    const onSubmit: SubmitHandler<FormValues> = async (data) => {
        // If you need multipart/form-data:
        const fd = new FormData();
        fd.append("name", data.name);
        fd.append("email", data.email);
        const file = data.image?.[0];
        if (file) fd.append("image", file);

        console.log("payload object:", data);
        // await fetch("/api/upload", { method: "POST", body: fd });
    };

    return (
        <section className="my-16">
            <div className="container px-4 mx-auto">
                <div className="mx-auto">
                    <div className="max-w-md mx-auto px-8 py-6 bg-gray-100 rounded-lg shadow-lg">
                        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Contact Us</h2>

                        <form onSubmit={handleSubmit(onSubmit)} noValidate>
                            {/* Name */}
                            <div className="mb-4">
                                <label className="block text-gray-800 mb-1" htmlFor="name">Your Name</label>
                                <input
                                    id="name"
                                    type="text"
                                    placeholder="Enter your name"
                                    className="w-full px-4 py-2 bg-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-300 transition duration-300"
                                    aria-invalid={!!errors.name}
                                    aria-describedby={errors.name ? "name-error" : undefined}
                                    {...register("name")}
                                />
                                {errors.name && (
                                    <p id="name-error" className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                                )}
                            </div>

                            {/* Email */}
                            <div className="mb-4">
                                <label className="block text-gray-800 mb-1" htmlFor="email">Your Email</label>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="Enter your email"
                                    className="w-full px-4 py-2 bg-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-300 transition duration-300"
                                    aria-invalid={!!errors.email}
                                    aria-describedby={errors.email ? "email-error" : undefined}
                                    {...register("email")}
                                />
                                {errors.email && (
                                    <p id="email-error" className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                                )}
                            </div>

                            {/* Image */}
                            <div className="mb-4">
                                <label className="block text-gray-800 mb-1" htmlFor="image">Image</label>
                                <input
                                    id="image"
                                    type="file"
                                    accept="image/*"
                                    className="w-full px-4 py-2 bg-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-300 transition duration-300"
                                    aria-invalid={!!errors.image}
                                    aria-describedby={errors.image ? "image-error" : undefined}
                                    {...register("image")}
                                />
                                {errors.image && (
                                    <p id="image-error" className="mt-1 text-sm text-red-600">{errors.image.message as string}</p>
                                )}
                            </div>

                            <button
                                disabled={isSubmitting}
                                className="w-full bg-yellow-300 text-gray-800 py-2 px-4 rounded-lg hover:bg-yellow-400 transition duration-300"
                                type="submit"
                            >
                                {isSubmitting ? "Submitting..." : "Submit"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Homework;

