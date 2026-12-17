import clsx from "clsx";
import Link from "next/link";

export const DesktopMenu = ({
  setActive,
  children,
}: {
  setActive: any;
  children: any;
}) => {
  return (
    <nav
      onMouseLeave={() => setActive(null)}
      className="relative flex flex-wrap items-center"
    >
      {children}
    </nav>
  );
};

export const DesktopMenuItem = ({
  setActive,
  active,
  item,
  bgColor,
}: {
  setActive: any;
  active: any;
  item: any;
  bgColor: any;
}) => {
  return (
    <div className="py-3" onMouseEnter={() => setActive(item.name)}>
      <div className="font-semibold lg:text-lg text-nowrap text-center mr-6 lg:mr-10">
        {item.dropdown.length === 0 ? (
          <Link href={item.href}>{item.name}</Link>
        ) : (
          <button
            type="button"
            aria-haspopup="true"
            aria-expanded={active === item.name}
            className="cursor-pointer font-semibold"
            onClick={() =>
              setActive(active === item.name ? null : item.name)
            }
            onFocus={() => setActive(item.name)}
          >
            {item.name} <span aria-hidden="true">▾</span>
          </button>
        )}
      </div>
      {active === item.name && item.dropdown.length !== 0 && (
        <div
          className="absolute top-full left-0 z-50 w-full bg-white/95 backdrop-blur-xl shadow-[0_24px_48px_rgba(21,60,85,0.16)] rounded-b-[20px] py-4 px-6"
        >
          <div className="max-w-7xl mx-auto flex flex-wrap justify-start">
            {item.dropdown.map((subItem: any, i: number) => (
              <Link
                key={i}
                href={subItem.href}
                onClick={() => setActive(null)}
                className="w-3/12 px-4 py-2 text-center text-hmblue hover:font-bold hover:bg-[#f5f5f7] rounded-xl"
              >
                {subItem.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export const MobileMenu = ({
  setActive,
  navOpen,
  children,
}: {
  setActive: any;
  navOpen: Boolean;
  children: any;
}) => {
  return (
    <nav
      className={clsx("px-2 pt-2 pb-4 text-lg", {
        block: navOpen,
        hidden: !navOpen,
      })}
    >
      {children}
    </nav>
  );
};

export const MobileMenuItem = ({
  setActive,
  active,
  item,
  navOpen,
  setNavOpen,
}: {
  setActive: any;
  active: any;
  item: any;
  navOpen: Boolean;
  setNavOpen: any;
}) => {
  if (item.dropdown.length === 0) {
    return (
      <Link
        href={item.href}
        className="mt-1 block px-2 py-1 font-semibold rounded"
        onClick={() => setNavOpen(false)}
      >
        {item.name}
      </Link>
    );
  }
  return (
    <div>
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={active === item.name}
        className="mt-1 block w-full px-2 py-1 text-left font-semibold rounded"
        onClick={() => setActive(active === item.name ? null : item.name)}
      >
        {item.name} <span aria-hidden="true">▾</span>
      </button>
      {active === item.name && (
        <div className="w-full py-2 border-y-2">
          {item.dropdown.map((subItem: any, i: number) => (
            <Link
              key={i}
              href={subItem.href}
              className="block text-center py-1"
              onClick={() => {
                setActive(null);
                setNavOpen(false);
              }}
            >
              {subItem.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
