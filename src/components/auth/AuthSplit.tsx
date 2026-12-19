import Image from "next/image";

/**
 * Shared login/signup layout: form on one side, a real photo with the
 * real logo and a slogan on the other. Desktop splits side by side,
 * phone stacks a short photo on top of the form.
 */
export function AuthSplit({
  photo,
  slogan,
  children,
}: {
  photo: string;
  slogan: string;
  children: React.ReactNode;
}) {
  return (
    <div className="lg:grid lg:grid-cols-2 lg:min-h-[calc(100dvh-30px)]">
      <div className="relative h-40 lg:h-auto overflow-hidden bg-ink">
        <Image
          src={photo}
          alt=""
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority
          aria-hidden
          className="object-cover scale-150 blur-[90px] brightness-[0.4] saturate-125"
        />
        <div className="absolute inset-0 [background:radial-gradient(ellipse_at_center,transparent_35%,rgba(10,10,10,0.75)_100%)]" />
        <Image
          src={photo}
          alt=""
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          priority
          className="object-contain drop-shadow-2xl"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/15 to-transparent lg:bg-gradient-to-r lg:from-ink/80 lg:via-transparent lg:to-transparent" />
        <div className="absolute left-4 lg:left-10 bottom-4 lg:bottom-10 right-4">
          <div className="bg-white inline-block p-2 mb-3">
            <Image
              src="/images/logo/safe-trading-logo-trimmed.png"
              alt="SAFE TRADING"
              width={1655}
              height={468}
              className="h-7 lg:h-9 w-auto"
            />
          </div>
          <p className="ds-heading text-white text-[18px] lg:text-[26px] max-w-xs lg:max-w-sm leading-tight hidden lg:block">
            {slogan}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-center px-4 py-8 lg:py-12">
        <div className="w-full max-w-[400px]">{children}</div>
      </div>
    </div>
  );
}
