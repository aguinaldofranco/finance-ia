import Image from "next/image";
import { Button } from "../_components/ui/button";
import { LogInIcon } from "lucide-react";

const LoginPage = () => {
  return (
    <div className="grid h-full grid-cols-2">
      {/* Coluna da esquerda */}
      <div className="mx-auto flex max-w-[550px] flex-col justify-center p-8">
        <Image src="/Frame 82.svg" alt="Logo" width={173} height={39} className="mb-8" />
        <div>
          <h1 className="text-4xl font-bold mb-8">Bem-vindo</h1>
          <p className='mb-3 text-muted-foreground'>
            A Finance AI é uma plataforma de gestão financeira que utiliza IA
            para monitorar suas movimentações e oferecer insights
            personalizados, facilitando o controle do seu orçamento.
          </p>
          <Button variant="outline">
            <LogInIcon className="mr-2" />
            Fazer login ou criar conta
            </Button>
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
