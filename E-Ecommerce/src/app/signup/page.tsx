import { ServiceBenefits } from "@/components/home/service-benefits";
import { Container } from "@/components/layout/container";
import SignUpForm from "@/components/signUp/signUpForm";
import { SignupWelcome } from "@/components/signUp/signup-welcome";

export default function Page() {
  return (
    <>
      <section className="bg-zinc-50 py-8 sm:py-12 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-12">
            <SignupWelcome />
            <SignUpForm />
          </div>
        </Container>
      </section>
      <ServiceBenefits compact />
    </>
  );
}
