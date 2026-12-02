import { Helmet } from "react-helmet-async";
import {
  EXPERIENCE_EDUCATION_HEADER_TITLE,
  EXPERIENCE_HEADER_TITLE,
  EXPERIENCE_JOBS_HEADER_TITLE,
  EXPERIENCE_PAGE_TITLE,
} from "../../consts/consts";
import { useEffect, useState } from "react";
import { getExperience } from "../../services/ExperienceService";
import type { ExperienceType } from "../../types/ExperienceType";
import Card from "../../components/Card/Card";
import './Experience.css';
import { imageErrorHandler, imageLoadHandler } from "../../hooks/imageErrorHandler";

export default function Experience() {
  const [experience, setExperience] = useState<ExperienceType[]>([]);
  const [loadingExperience, setLoadingExperience] = useState<boolean>(true);
  const [errorExperience, setErrorExperience] = useState<boolean>(false);

  useEffect(() => {
    getExperience()
      .then((res) => {
        setExperience(res);
        setLoadingExperience(false);
      })
      .catch(() => {
        setErrorExperience(true);
        setLoadingExperience(false);
      });
  }, []);

  // console.log(experience);

  return (
    <>
      <Helmet>
        <title>{EXPERIENCE_PAGE_TITLE}</title>
      </Helmet>

      <header className="pt-5 text-center">
        <h1 className="text-info display-3">{EXPERIENCE_HEADER_TITLE}</h1>
      </header>

      <div className="experience-container pt-5">
        <div className="row d-flex justify-content-center flex-sm-column flex-md-row flex-lg-row mt-4 mb-5 gap-5">
          <div className="col-5">
            <h2 className="text-info text-center">{EXPERIENCE_EDUCATION_HEADER_TITLE}</h2>
            {experience.map((el) => {
              if (el.type === "education") {
                return <div key={el.id} className="mb-3">
                  <Card>
                    <div className="row">
                      <div className="col-5">
                        <img src={el.image_url} className="exp-img" onError={imageErrorHandler} onLoad={imageLoadHandler} referrerPolicy="no-referrer"></img>
                      </div>
                      <div className="col-5">
                        <h3 className="exp-card-heading text-center">{el.formation_en}</h3>
                        <p className="exp-p text-center">
                          {el.start_year} - {el.end_year} {el.place}
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>
              }
            })}
          </div>
          <div className="col-5">
            <h2 className="text-info text-center">{EXPERIENCE_JOBS_HEADER_TITLE}</h2>
            {experience.map((el) => {
              if (el.type === "job") {
                return <div key={el.id} className="mb-3">
                  <Card>
                    <div className="row">
                      <div className="col-5">
                        <img src={el.image_url} className="exp-img" onError={imageErrorHandler} onLoad={imageLoadHandler} referrerPolicy="no-referrer"></img>
                      </div>
                      <div className="col-5">
                        <h3 className="exp-card-heading text-center">{el.job_title_en}</h3>
                        <p className="exp-p text-center">
                          {el.start_year} - {el.end_year} {el.place}
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>
              }
            })}
          </div>
        </div>
      </div>
    </>
  );
}
