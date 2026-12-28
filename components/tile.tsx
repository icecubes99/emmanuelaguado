import { Fragment, type ComponentType } from "react"
import type { BoardState } from "@/hooks/use-board-state"
import { useNow } from "@/hooks/use-now"
import { tileStyle } from "@/lib/board-layout"
import { manilaTime } from "@/lib/manila-time"
import { isProject, projects } from "@/lib/projects"
import { relatedTiles, tiles, type TileKey } from "@/lib/tiles"
import { useBoard } from "./board-context"
import AboutCard from "./cards/about-card"
import ClockCard from "./cards/clock-card"
import ContactCard from "./cards/contact-card"
import GithubCard from "./cards/github-card"
import LetterboxdCard from "./cards/letterboxd-card"
import LinkedinCard from "./cards/linkedin-card"
import OldInternetCard from "./cards/old-internet-card"
import ProjectCard from "./cards/project-card"
import ProjectsCard from "./cards/projects-card"
import ResumeCard from "./cards/resume-card"
import SchoolCard from "./cards/school-card"
import ToolsCard from "./cards/tools-card"
import WeatherCard from "./cards/weather-card"
import WorkCard from "./cards/work-card"
import OldInternetFace from "./old-internet-face"

/** What each tile shows once it is open. The projects share ProjectCard. */
const cards: Partial<Record<TileKey, ComponentType>> = {
    about: AboutCard,
    work: WorkCard,
    contact: ContactCard,
    tools: ToolsCard,
    school: SchoolCard,
    projects: ProjectsCard,
    clock: ClockCard,
    weather: WeatherCard,
    resume: ResumeCard,
    linkedin: LinkedinCard,
    github: GithubCard,
    letterboxd: LetterboxdCard,
    "old-internet": OldInternetCard,
}

interface TileProps {
    tile: TileKey
    board: BoardState
    /** Only tiles that used this skill stay bright */
    skill: string
}

export default function Tile({ tile, board, skill }: TileProps) {
    const { openTile } = useBoard()
    const isOpen = tile === board.open
    const isRelated = tile in relatedTiles[board.open]
    const usesSkill = isProject(tile) && projects[tile].tools.includes(skill)
    const classes = [
        "tile",
        isOpen && "open",
        isOpen && board.full && "full",
        !isOpen && isRelated && "related",
        !isOpen && !isRelated && board.places[tile].w === 1 && "small",
        !isOpen && skill && !usesSkill && "dim",
    ]
    const Card = cards[tile]
    return (
        <div
            className={classes.filter(Boolean).join(" ")}
            data-tile={tile}
            style={tileStyle(tile, board)}
            inert={board.full && !isOpen}
        >
            {tile === "old-internet" ? (
                <OldInternetFace open={board.open} onClick={() => openTile(tile)} />
            ) : (
                <TileFace tile={tile} open={board.open} onClick={() => openTile(tile)} />
            )}
            {isOpen && (isProject(tile) ? <ProjectCard project={tile} /> : Card && <Card />)}
        </div>
    )
}

/** The closed side of a tile. Its words change to fit the tile that is open. */
function TileFace({ tile, open, onClick }: { tile: TileKey; open: TileKey; onClick: () => void }) {
    const { weather } = useBoard()
    const time = manilaTime(useNow())
    const { image, label: usualLabel, text: usualText } = tiles[tile]
    const note = relatedTiles[open][tile]
    const label = note?.label ?? usualLabel
    const live = { clock: time, weather: weather ? `${weather[0].high}°` : "" }
    const text = note?.text ?? (tile === "clock" || tile === "weather" ? live[tile] : usualText)
    const spoken = image ? note?.label : note ? [text, label].filter(Boolean).join(", ") : text

    return (
        <button
            className="face"
            onClick={onClick}
            aria-label={usualLabel + (spoken ? `: ${spoken}` : "")}
        >
            {/* the key makes new words fade in */}
            <Fragment key={(note?.text ?? "") + label}>
                {image ? (
                    <>
                        <img src={`/board/t/${image}.webp`} alt="" />
                        <i>
                            {usualLabel}
                            {note && <small>{label}</small>}
                        </i>
                    </>
                ) : (
                    <>
                        <b>{text}</b>
                        <i>{label}</i>
                    </>
                )}
            </Fragment>
        </button>
    )
}
