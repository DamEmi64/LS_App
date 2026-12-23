import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";
import { call } from "@/shared";
import { Chapter, Hero, HeroDto } from "@/features/rpg";
import PlayerWindow from "@/features/rpg/components/PlayerWindow";
import { useSearchParams } from "react-router-dom";
import { Accordion, AccordionDetails, AccordionSummary, Alert, Grid, Typography } from "@mui/material";
import { ChapterSummary } from "@/features/rpg/components/chapterSummary";
import DiceBox from "@/features/rpg/components/dice/dice";
import HeroForm from '../components/heroForm';
import { useAuth } from "@/features/auth";
import { notify } from "@/shared/components/NotificationListener";

const PlayerPage = () => {
    const [hero, setHero] = useState<Hero>();
    const [chapter, setChapter] = useState<Chapter>();

    const { t } = useTranslation();
    const auth = useAuth();
    const [searchParams] = useSearchParams();

    const heroId = searchParams.get('heroId');
    const chapterId = searchParams.get('chapterId');
    const canAccessPlayerData = Boolean(auth.user && auth.checkPermission(["rpg"]));

    const toDto = (data: Hero): HeroDto => ({
        ...data,
        playerData: data.playerData || '',
        skills: data.skills || []
    } as unknown as HeroDto);

    const saveHero = async (data: HeroDto) => {
        if (!canAccessPlayerData || !data.id) return;
        try {
            await call(api => api.heroesApi.updateByIdPlayerData, {
                id: data.id,
                playerDataDto: {
                    playerData: data.playerData ?? "",
                    skills: (data.skills ?? []).map((skill, index) => ({
                        id: typeof skill.id === "number" ? skill.id : index + 1,
                        skillId: typeof skill.skillId === "string" ? skill.skillId : null,
                        title: skill.title ?? "",
                        value: Number(skill.value ?? 0),
                    })),
                },
            });
        } catch {
            notify("error", t("rpg.playerPage.saveFailed"));
        }
    };

    const HeroToDto = (data?: Hero) => {
        if (!data) return {} as HeroDto;

        return {
            ...(data as unknown as HeroDto),
            playerData: data.playerData || "",
            skills: (data.skills || []).map((skill, index) => ({
                ...skill,
                skillId: typeof skill.id === "string" ? skill.id : skill.skillId,
                id: index + 1,
            })),
        };
    };

    useEffect(() => {
        let active = true;
        if (!canAccessPlayerData) {
            setHero(undefined);
            setChapter(undefined);
            return () => { active = false; };
        }

        const load = async () => {
            try {
                const [loadedHero, loadedChapter] = await Promise.all([
                    heroId ? call<Hero>(api => api.heroesApi.getById, { id: heroId }) : Promise.resolve(undefined),
                    chapterId ? call<Chapter>(api => api.chaptersApi.getById, { id: chapterId }) : Promise.resolve(undefined),
                ]);
                if (active) {
                    setHero(loadedHero);
                    setChapter(loadedChapter);
                }
            } catch {
                if (active) notify("error", t("rpg.playerPage.loadFailed"));
            }
        };

        void load();
        return () => { active = false; };
    }, [heroId, chapterId, canAccessPlayerData, t]);

    return (
        <Grid container spacing={2} padding={2}>
            {!auth.user && <Grid size={{ xs: 12 }}><Alert severity="info">{t("rpg.playerPage.loginRequired")}</Alert></Grid>}
            {auth.user && !canAccessPlayerData && <Grid size={{ xs: 12 }}><Alert severity="warning">{t("rpg.playerPage.permissionRequired")}</Alert></Grid>}
            
            {/* Chapter */}
            {chapter && (
                <Grid size={{xs:12}}>
                    <ChapterSummary chapter={chapter} />
                </Grid>
            )}

            {/* Hero Accordion */}
            {hero && (
                <Grid size={{xs:12}}>
                    <Accordion>
                        <AccordionSummary expandIcon={<ArrowDownwardIcon />}>
                            <Typography>
                                {hero.firstName} {hero.lastName}
                            </Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                            <HeroForm hero={toDto(hero)} />
                        </AccordionDetails>
                    </Accordion>
                </Grid>
            )}

            {/* Dice */}
            <Grid size={{xs:12}}>
                <DiceBox />
            </Grid>

            {/* Player Window */}
            <Grid size={{xs:12}}>
                <PlayerWindow 
                    hero={HeroToDto(hero)} 
                    toSave={canAccessPlayerData ? saveHero : undefined}
                />
            </Grid>

        </Grid>
    );
};

export default PlayerPage;
