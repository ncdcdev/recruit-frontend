import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { ContentController } from '../src/content/content.controller';
import { ContentService } from '../src/content/content.service';

describe('ContentController (e2e)', () => {
  let app: INestApplication;
  let service: Record<keyof ContentService, jest.Mock>;

  beforeEach(async () => {
    service = {
      findAll: jest.fn().mockResolvedValue([]),
      findOne: jest.fn().mockResolvedValue({}),
      create: jest.fn().mockResolvedValue({}),
      update: jest.fn().mockResolvedValue({}),
      delete: jest.fn().mockResolvedValue({}),
    };
    const moduleFixture: TestingModule = await Test.createTestingModule({
      controllers: [ContentController],
      providers: [{ provide: ContentService, useValue: service }],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('/content (GET)', () => {
    return request(app.getHttpServer()).get('/content').expect(200);
  });

  describe('存在しないIDの場合は 400 を返す', () => {
    it('/content/:id (GET)', () => {
      service.findOne.mockResolvedValue(null);
      return request(app.getHttpServer()).get('/content/99999').expect(400);
    });

    it('/content/:id (PUT)', () => {
      service.update.mockResolvedValue(null);
      return request(app.getHttpServer())
        .put('/content/99999')
        .send({ title: 'x' })
        .expect(400);
    });

    it('/content/:id (DELETE)', () => {
      service.delete.mockResolvedValue(null);
      return request(app.getHttpServer()).delete('/content/99999').expect(400);
    });
  });
});
