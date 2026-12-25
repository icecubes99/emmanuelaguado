import VersionPicker from "@/components/version-picker"

/** Lets the browser fetch a version as soon as the pointer rests on it. */
const speculationRules = {
    prefetch: [{ urls: ["/modern", "/retro"], eagerness: "moderate" }],
}

export default function Home() {
    return (
        <>
            <script
                type="speculationrules"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(speculationRules) }}
            />
            <VersionPicker />
        </>
    )
}
