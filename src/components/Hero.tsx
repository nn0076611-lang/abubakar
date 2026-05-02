import Image from "next/image";

export default function Hero() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between p-10 gap-6">
      <div>
        <h1 className="text-4xl font-bold mb-4">
          Save Nature, Save Future 🌍
        </h1>
        <p className="text-gray-600 max-w-md">
          Join us in spreading awareness about environmental protection
          and sustainable living.
        </p>
      </div>

      <Image
        src="/nature1.jpg"
        alt="Nature"
        width={400}
        height={300}
        className="rounded"
      />
    </section>
  );
}