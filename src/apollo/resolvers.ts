import { Resolver, Query } from "type-graphql";
import { Me } from "./type-defs";
import { ALL_SKILLS, RESUME_DATA } from "../data/resume-data";

@Resolver(() => Me)
export class MeResolver {
  @Query(() => Me)
  me(): Me {
    return {
      ...RESUME_DATA,
      skills: ALL_SKILLS,
      projects: RESUME_DATA.projects.map((project) => ({
        ...project,
        link: project.links[0],
      })),
    } as any;
  }
}
