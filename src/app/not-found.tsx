import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/layout/Logo";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F6F7F4] px-4 text-center">
      <div className="mb-8">
        <Logo href="/" size="md" />
      </div>
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E6F2ED] text-[#0E7C66] mb-4">
        <Compass className="h-7 w-7" />
      </div>
      <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#112A26]">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-500">
        The page or task you are looking for does not exist or you do not have
        permission to view it.
      </p>
      <div className="mt-6 flex items-center gap-3">
        <Link href="/dashboard">
          <Button leftIcon={<ArrowLeft className="h-4 w-4" />}>
            Back to Dashboard
          </Button>
        </Link>
        <Link href="/">
          <Button variant="outline">Home</Button>
        </Link>
      </div>
    </div>
  );
}
