export default function Footer() {
    return (
        <div className="mt-20">
            <div className="text-center">
                <a href="#!" className="text-2xl font-semibold">
                    {/* <img src="/assets/logo.png" alt="" className="w-36 mx-auto mb-2 dark:hidden" />
                    <img src="/assets/logo_dark.png" alt="" className="w-36 mx-auto mb-2 hidden dark:block" /> */}
                    Anshul.
                </a>

                <div className="w-max flex items-center gap-2 mx-auto">
                    <img src="./assets/mail_icon.png" alt="" className="w-5 dark:hidden" />
                    <img src="./assets/mail_icon_dark.png" alt="" className="w-5 hidden dark:block" />

                    <a href="mailto:anshulkatariya19@gmail.com">anshulkatariya19@gmail.com</a>
                </div>
            </div>
            <div className="text-center sm:flex items-center justify-between border-t border-gray-400 mx-[10%] mt-12 py-3">
                <p>© {new Date().getFullYear()} <a href="https://prebuiltui.com" target="_blank">• All rights reserved.</a>  Made by <a href="https://themewagon.com" target="_blank">Anshul Kataria..</a> </p>
                <ul className="flex items-center gap-10 justify-center mt-4 sm:mt-0">
                    <li><a href="https://www.linkedin.com/in/anshul-kataria-782a47230/">LinkedIn</a></li>
                    <li><a href="https://www.instagram.com/itz_anshul_katariya/">Instagram</a></li>
                    <li><a href="https://github.com/katariya1093?tab=repositories">GitHub</a></li>
                </ul>
            </div>
        </div>
    )
}