import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from 'zod';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

function App() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: {
      email: "thisIsPlaceholder@email.com",
    },
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      if (data.email.length <= 4) {
        throw new Error("Email length is less than or equal to 4");
      }
      console.log(data);
    } catch (error) {
      setError("root", {
        type: "manual",
        message: error instanceof Error ? error.message : String(error),
      });
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="gap-2 p-10 bg-emerald-100 min-h-screen">
      <div>
        <input className="m-2 border w-100" {...register("email")} type="text" placeholder="Email" />
        {errors.email && (
          <div className="text-red-600 m-2">{errors.email.message}</div>
        )}
      </div>

      <div>
        <input className="m-2 border w-100" {...register("password")} type="password" placeholder="Password" />
        {errors.password && (
          <div className="text-red-600 m-2">{errors.password.message}</div>
        )}
      </div>

      <button disabled={isSubmitting} className="m-2 bg-emerald-300 p-1 rounded-lg border-2 hover:bg-emerald-200" type="submit">
        {isSubmitting ? "Loading..." : "Submit"}
      </button>
      {errors.root && <div className="text-red-600 m-2">{errors.root.message}</div>}
    </form>
  );
};

export default App;
