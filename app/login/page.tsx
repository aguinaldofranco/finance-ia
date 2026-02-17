import Image from "next/image";
import { Button } from "../_components/ui/button";
import { LogInIcon } from "lucide-react";
import { SignInButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

const LoginPage = async () => {
  const { userId } = await auth();
  if (userId) {
    redirect("/");
  }

  return (
    <div className="grid h-full grid-cols-2">
      {/* Coluna da esquerda */}
      <div className="mx-auto flex max-w-[550px] flex-col justify-center p-8">
        <Image
          src="/Frame 82.svg"
          alt="Logo"
          width={173}
          height={39}
          className="mb-8"
        />
        <div>
          <h1 className="mb-8 text-4xl font-bold">Bem-vindo</h1>
          <p className="text-muted-foreground mb-3">
            A Finance AI é uma plataforma de gestão financeira que utiliza IA
            para monitorar suas movimentações e oferecer insights
            personalizados, facilitando o controle do seu orçamento.
          </p>

          <SignInButton>
            <Button variant="outline">
              <LogInIcon className="mr-2" />
              Fazer login ou criar conta
            </Button>
          </SignInButton>
        </div>
      </div>
      {/* Coluna da direita */}
      <div className="relative h-full w-full">
        <Image
          src="/realistic-blur-background-store-department-store-supermarket-grocery-store-ai-generated-image 1@2x.png"
          alt="Login Image"
          fill
          className="object-cover"
        />
      </div>
    </div>
  );
};

export default LoginPage;
