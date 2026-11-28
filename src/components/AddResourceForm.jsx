import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const schema = z.object({
  title: z.string().trim().min(3, "Enter at least 3 characters"),

  url: z.string().trim().url("Enter a valid URL (include https://)"),

  category: z.enum(
    ["Websites", "GitHub Repos", "Tutorials"],
    { message: "Select a category" }
  ),

  language: z.enum(
    ["JavaScript", "React", "Python", "Java", "SQL", "CSS", "Others"],
    { message: "Select a language" }
  ),

  description: z.string().trim()
    .min(10, "Enter at least 10 characters")
})

function AddResourceForm() {

  const [success, setSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    resolver: zodResolver(schema)
  })

  function onSubmit(data) {
    console.log(data)
    setSuccess(true)
    reset()
  }

  return (
    <div className="w-full max-w-lg mx-auto my-6 h-fit bg-white p-6 rounded shadow">

      <h2 className="text-2xl font-bold mb-4">
        Add Resource
      </h2>

      <form
        noValidate
        onSubmit={handleSubmit(onSubmit, () => setSuccess(false))}
        className="space-y-4"
      >

        <div>
          <label>Resource Title</label>
          <input
            {...register("title")}
            placeholder="e.g. MDN Web Docs"
            className="border p-2 w-full rounded"
          />
          <p className="text-red-500 text-sm">
            {errors.title?.message}
          </p>
        </div>

        <div>
          <label>Resource URL</label>
          <input
            {...register("url")}
            placeholder="https://developer.mozilla.org"
            className="border p-2 w-full rounded"
          />
          <p className="text-red-500 text-sm">
            {errors.url?.message}
          </p>
        </div>

        <div>
          <label>Category</label>
          <select
            {...register("category")}
            className="border p-2 w-full rounded"
          >
            <option value="">Select Category</option>
            <option>Websites</option>
            <option>GitHub Repos</option>
            <option>Tutorials</option>
          </select>
          <p className="text-red-500 text-sm">
            {errors.category?.message}
          </p>
        </div>

        <div>
          <label>Language</label>
          <select
            {...register("language")}
            className="border p-2 w-full rounded"
          >
            <option value="">Select Language</option>
            <option>JavaScript</option>
            <option>React</option>
            <option>Python</option>
            <option>Java</option>
            <option>SQL</option>
            <option>CSS</option>
            <option>Others</option>
          </select>
          <p className="text-red-500 text-sm">
            {errors.language?.message}
          </p>
        </div>

        <div>
          <label>Description</label>
          <textarea
            {...register("description")}
            placeholder="Short note about this resource"
            className="border p-2 w-full rounded"
          />
          <p className="text-red-500 text-sm">
            {errors.description?.message}
          </p>
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded w-full"
        >
          Add Resource
        </button>

      </form>

      {success && (
        <p className="text-green-600 mt-4">
          Resource added successfully!
        </p>
      )}

    </div>
  )
}

export default AddResourceForm