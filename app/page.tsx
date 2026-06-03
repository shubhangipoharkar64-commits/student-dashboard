import { supabase } from "./lib/supabase";
import HeroTile from "../components/HeroTile";
import ActivityTile from "../components/ActivityTile";
import CourseCard from "../components/CourseCard";

export default async function Home() {
  const { data: courses } = await supabase
    .from("courses")
    .select("*");

  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <div className="grid min-h-screen lg:grid-cols-[220px_1fr]">

        {/* Sidebar */}
        <nav className="hidden md:block border-r border-zinc-800 p-6">
          <h2 className="text-2xl font-bold mb-8">
            LearnX
          </h2>

          <div className="space-y-4 text-zinc-300">
            <p>🏠 Dashboard</p>
            <p>📚 Courses</p>
            <p>📈 Progress</p>
            <p>⚙️ Settings</p>
          </div>
        </nav>

        {/* Main Content */}
        <section className="p-6">

          <div className="lg:grid lg:grid-cols-2 gap-6">
            <HeroTile />
            <ActivityTile />
          </div>

          <div className="grid md:grid-cols-2 gap-4 mt-6">
            {courses?.map((course) => (
              <CourseCard
                key={course.id}
                title={course.title}
                progress={course.progress}
                iconName={course.icon_name}
              />
            ))}
          </div>

        </section>

      </div>
    </main>
  );
}