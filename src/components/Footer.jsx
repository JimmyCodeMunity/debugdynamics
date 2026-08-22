export default function Footer() {
    return (
        <>


            <footer className="px-6 md:px-16 lg:px-24 xl:px-32 w-full text-sm text-slate-500 bg-[hsl(var(--background)/0.8)] backdrop-blur supports-[backdrop-filter]:bg-[hsl(var(--background)/0.6)] pt-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-14">
                    <div className="sm:col-span-2 lg:col-span-1">
                        <h2 className="text-xl">Debug Dynamics</h2>
                        <p className="text-sm/7 mt-6">Debug Dynamics gives engineering teams the observability, tooling, and automation they need to move fast without breaking things.</p>
                    </div>
                    <div className="flex flex-col lg:items-center lg:justify-center">
                        <div className="flex flex-col text-sm space-y-2.5">
                            <h2 className="font-semibold mb-5 text-gray-800">Company</h2>
                            <a className="hover:text-slate-600 transition" href="/about">About us</a>
                            <a className="hover:text-slate-600 transition" href="/careers">Careers<span className="text-xs text-white bg-[#1bbde4] rounded-md ml-2 px-2 py-1">We’re hiring!</span></a>
                            <a className="hover:text-slate-600 transition" href="/contactus">Contact us</a>
                        </div>
                    </div>
                    <div>
                        <h2 className="font-semibold text-gray-800 mb-5">Subscribe to our newsletter</h2>
                        <div className="text-sm space-y-6 max-w-sm">
                            <p>The latest news, articles, and resources, sent to your inbox weekly.</p>
                            <div className="flex items-center justify-center gap-2 p-2 rounded-md bg-indigo-50">
                                <input className="focus:ring-2 bg-white ring-indigo-600 outline-none w-full max-w-64 py-2 rounded px-2" type="email" placeholder="Enter your email" />
                                <button className="bg-[#1bbde4] px-4 py-2 text-white rounded">Subscribe</button>
                            </div>
                        </div>
                    </div>
                </div>
                <p className="py-4 text-center border-t mt-6 border-slate-200">
                    Copyright 2026 © <a href="https://prebuiltui.com">debugdynamics</a> All Right Reserved.
                </p>
            </footer>
        </>
    );
};