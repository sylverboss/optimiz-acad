import { content } from "@/lib/content";
import { Sprout } from "lucide-react";

export default function PromoBanner() {
    const { text, linkText, linkUrl } = content.promoBanner;
    return (
        <div id="promo-banner" className="bg-gray-100 py-2 text-center text-sm text-gray-700">
            <p>
                <Sprout className="inline-block text-green-500 mr-2 h-4 w-4" />
                {text}
                <a href={linkUrl} className="font-bold underline text-primary hover:text-blue-700 ml-1">
                    {linkText}
                </a>
            </p>
        </div>
    );
}
