import { prisma } from "../client/prisma"

import { GENRE,SUBGENRE } from "../../generated/prisma/client"

const genres = [
    { genre: GENRE.FOOD },
    { genre: GENRE.TRAVEL },
    { genre: GENRE.HEALTH },
    { genre: GENRE.FITNESS },
    { genre: GENRE.LIFESTYLE },
    { genre: GENRE.FASHION },
    { genre: GENRE.BEAUTY },
    { genre: GENRE.PARENTING },
    { genre: GENRE.BUSINESS },
    { genre: GENRE.SPORTS },
    { genre: GENRE.ARTMUSIC },
    { genre: GENRE.GAMING },
    { genre: GENRE.COACHING },
    { genre: GENRE.INTERIOR },
    { genre: GENRE.POLITICS },
    { genre: GENRE.AI }
]

const subGenres = [
    { subGenres: SUBGENRE.RECIPES },
    { subGenres: SUBGENRE.BAKING },
    { subGenres: SUBGENRE.STREET_FOOD },
    { subGenres: SUBGENRE.RESTAURANT_REVIEWS },
    { subGenres: SUBGENRE.VEGAN_VEGETARIAN },
    { subGenres: SUBGENRE.DRINKS_COCKTAILS },
    { subGenres: SUBGENRE.ADVENTURE_TRAVEL },
    { subGenres: SUBGENRE.BUDGET_TRAVEL },
    { subGenres: SUBGENRE.LUXURY_TRAVEL },
    { subGenres: SUBGENRE.SOLO_TRAVEL },
    { subGenres: SUBGENRE.TRAVEL_GUIDES },
    { subGenres: SUBGENRE.CULTURAL_TRAVEL },
    { subGenres: SUBGENRE.MENTAL_HEALTH },
    { subGenres: SUBGENRE.NUTRITION },
    { subGenres: SUBGENRE.SLEEP },
    { subGenres: SUBGENRE.WOMENS_HEALTH },
    { subGenres: SUBGENRE.MENS_HEALTH },
    { subGenres: SUBGENRE.ALTERNATIVE_MEDICINE },
    { subGenres: SUBGENRE.WEIGHT_TRAINING },
    { subGenres: SUBGENRE.YOGA },
    { subGenres: SUBGENRE.RUNNING },
    { subGenres: SUBGENRE.HOME_WORKOUTS },
    { subGenres: SUBGENRE.WEIGHT_LOSS },
    { subGenres: SUBGENRE.CROSSFIT },
    { subGenres: SUBGENRE.MINIMALISM },
    { subGenres: SUBGENRE.PRODUCTIVITY },
    { subGenres: SUBGENRE.RELATIONSHIPS },
    { subGenres: SUBGENRE.PERSONAL_GROWTH },
    { subGenres: SUBGENRE.DAILY_VLOGS },
    { subGenres: SUBGENRE.SUSTAINABLE_LIVING },
    { subGenres: SUBGENRE.STREETWEAR },
    { subGenres: SUBGENRE.LUXURY_FASHION },
    { subGenres: SUBGENRE.THRIFT_FASHION },
    { subGenres: SUBGENRE.MENS_FASHION },
    { subGenres: SUBGENRE.WOMENS_FASHION },
    { subGenres: SUBGENRE.ACCESSORIES },
    { subGenres: SUBGENRE.SKINCARE },
    { subGenres: SUBGENRE.MAKEUP },
    { subGenres: SUBGENRE.HAIRCARE },
    { subGenres: SUBGENRE.NAILS },
    { subGenres: SUBGENRE.FRAGRANCE },
    { subGenres: SUBGENRE.GROOMING },
    { subGenres: SUBGENRE.NEWBORN_CARE },
    { subGenres: SUBGENRE.TODDLERS },
    { subGenres: SUBGENRE.TEENS },
    { subGenres: SUBGENRE.HOMESCHOOLING },
    { subGenres: SUBGENRE.FAMILY_ACTIVITIES },
    { subGenres: SUBGENRE.SINGLE_PARENTING },
    { subGenres: SUBGENRE.STARTUPS },
    { subGenres: SUBGENRE.FREELANCING },
    { subGenres: SUBGENRE.E_COMMERCE },
    { subGenres: SUBGENRE.MARKETING },
    { subGenres: SUBGENRE.PERSONAL_FINANCE },
    { subGenres: SUBGENRE.INVESTING },
    { subGenres: SUBGENRE.FOOTBALL },
    { subGenres: SUBGENRE.BASKETBALL },
    { subGenres: SUBGENRE.COMBAT_SPORTS },
    { subGenres: SUBGENRE.ATHLETICS },
    { subGenres: SUBGENRE.SPORTS_ANALYSIS },
    { subGenres: SUBGENRE.ESPORTS_SPORTS },
    { subGenres: SUBGENRE.PAINTING },
    { subGenres: SUBGENRE.DIGITAL_ART },
    { subGenres: SUBGENRE.PHOTOGRAPHY },
    { subGenres: SUBGENRE.MUSIC_PRODUCTION },
    { subGenres: SUBGENRE.MUSIC_REVIEWS },
    { subGenres: SUBGENRE.INSTRUMENTS },
    { subGenres: SUBGENRE.PC_GAMING },
    { subGenres: SUBGENRE.CONSOLE_GAMING },
    { subGenres: SUBGENRE.MOBILE_GAMING },
    { subGenres: SUBGENRE.GAME_REVIEWS },
    { subGenres: SUBGENRE.STREAMING_GAMING },
    { subGenres: SUBGENRE.RETRO_GAMING },
    { subGenres: SUBGENRE.LIFE_COACHING },
    { subGenres: SUBGENRE.CAREER_COACHING },
    { subGenres: SUBGENRE.EXECUTIVE_COACHING },
    { subGenres: SUBGENRE.RELATIONSHIP_COACHING },
    { subGenres: SUBGENRE.SPIRITUAL_COACHING },
    { subGenres: SUBGENRE.PUBLIC_SPEAKING },
    { subGenres: SUBGENRE.HOME_DECOR },
    { subGenres: SUBGENRE.DIY_PROJECTS },
    { subGenres: SUBGENRE.SMALL_SPACES },
    { subGenres: SUBGENRE.FURNITURE },
    { subGenres: SUBGENRE.LANDSCAPING_GARDEN },
    { subGenres: SUBGENRE.HOME_RENOVATION },
    { subGenres: SUBGENRE.LOCAL_POLITICS },
    { subGenres: SUBGENRE.INTERNATIONAL_RELATIONS },
    { subGenres: SUBGENRE.POLICY_ANALYSIS },
    { subGenres: SUBGENRE.ELECTIONS },
    { subGenres: SUBGENRE.GOVERNANCE },
    { subGenres: SUBGENRE.ACTIVISM },
    { subGenres: SUBGENRE.MACHINE_LEARNING },
    { subGenres: SUBGENRE.AI_TOOLS },
    { subGenres: SUBGENRE.PROMPT_ENGINEERING },
    { subGenres: SUBGENRE.AI_ETHICS },
    { subGenres: SUBGENRE.AI_FOR_BUSINESS },
    { subGenres: SUBGENRE.GENERATIVE_AI }
]


/**
 * seeds the database with genres and subgenres if they are not already present. This function checks the database for existing genres and subgenres, and if none are found, it populates the database with predefined values.
 * @returns {Promise<void>} Nothing since all it does is check if no genres are present.
 */
export default async function checkGenres():Promise<void>{

    const checkGenresInDatabase = await prisma.blogGenre.findMany()

    const checkSubGenresInDatabase = await prisma.blogSubGenre.findMany()

    if(checkGenresInDatabase.length <= 0 || (checkSubGenresInDatabase.length <= 0)) { 
        console.log("No genres found in database: running provision commands to seed database")

        await prisma.$transaction(async (tx) => {
            await prisma.blogGenre.createMany({
                data: genres
            })


            await prisma.blogSubGenre.createMany({
                data: subGenres
            })
        })
    }
}