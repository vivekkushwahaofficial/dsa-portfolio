import { Code2, Trophy } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function Hero() {
    return (
        <section className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-700 p-10 text-white shadow-lg">
            <h1 className="text-5xl font-bold">
                Hi, I'm Vivek Kumar 👋
            </h1>

            <p className="mt-4 max-w-3xl text-lg text-blue-100">
                Java Backend Developer • Spring Boot Enthusiast • DSA Learner
            </p>

            <p className="mt-2 max-w-3xl text-blue-200">
                Building scalable backend applications and solving Data Structures &
                Algorithms problems.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
                <a
                    href="https://github.com/vivekkushwahaofficial"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-lg bg-white px-5 py-3 font-semibold text-blue-700 hover:bg-blue-50"
                >
                    <FaGithub size={20} />
                    GitHub
                </a>

                <button className="flex items-center gap-2 rounded-lg border border-white px-5 py-3 hover:bg-white hover:text-blue-700">
                    <Code2 size={20} />
                    View Problems
                </button>

                <button className="flex items-center gap-2 rounded-lg border border-white px-5 py-3 hover:bg-white hover:text-blue-700">
                    <Trophy size={20} />
                    Achievements
                </button>
            </div>
        </section>
    );
}