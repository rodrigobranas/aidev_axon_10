import cors from 'cors';
import express, { ErrorRequestHandler, Express, Request, Response } from 'express';
import { createOpenMeteoClient } from './data/openMeteoClient';
import { createWeatherRoutes } from './routes/weatherRoutes';
import { WeatherService } from './services/types/WeatherService';
import { isWeatherServiceError } from './services/weatherError';
import { createWeatherService } from './services/weatherService';

interface CreateAppInput {
  weatherService?: WeatherService;
}

function getWeatherService(input: CreateAppInput) {
  return input.weatherService ?? createWeatherService({ openMeteoClient: createOpenMeteoClient() });
}

const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (isWeatherServiceError(error)) {
    const statusCode = error.kind === 'business' ? 422 : 500;
    const logMethod = error.kind === 'business' ? console.warn : console.error;
    logMethod({ code: error.code, message: error.message });

    res.status(statusCode).json({ error: { code: error.code, message: error.message } });
    return;
  }

  console.error(error);
  res.status(500).json({
    error: {
      code: 'WEATHER_PROVIDER_UNAVAILABLE',
      message: 'Unexpected server error',
    },
  });
};

export function createApp(input: CreateAppInput = {}): Express {
  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.get('/health', (_req: Request, res: Response) => {
    res.json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
    });
  });

  app.use(createWeatherRoutes({ weatherService: getWeatherService(input) }));
  app.use(errorHandler);

  return app;
}
