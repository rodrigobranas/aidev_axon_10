import { NextFunction, Request, Response, Router } from 'express';
import { WeatherService } from '../services/types/WeatherService';

interface CreateWeatherRoutesInput {
  weatherService: WeatherService;
}

function getQueryValue(value: unknown) {
  return typeof value === 'string' ? value : '';
}

function getQueryNumber(value: unknown) {
  const queryValue = getQueryValue(value).trim();

  return queryValue ? Number(queryValue) : Number.NaN;
}

export function createWeatherRoutes(input: CreateWeatherRoutesInput) {
  const router = Router();
  const { weatherService } = input;

  router.get('/city-weather-reports', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const report = await weatherService.getWeatherByCity({ city: getQueryValue(req.query.city) });
      res.status(200).json(report);
    } catch (error) {
      next(error);
    }
  });

  router.get('/coordinate-weather-reports', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const report = await weatherService.getWeatherByCoordinates({
        latitude: getQueryNumber(req.query.latitude),
        longitude: getQueryNumber(req.query.longitude),
      });
      res.status(200).json(report);
    } catch (error) {
      next(error);
    }
  });

  return router;
}
