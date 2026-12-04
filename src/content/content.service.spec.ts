import { ContentService } from './content.service';
import { Repository } from 'typeorm';
import { Content } from '../entities/content.entity';
import { Test } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';

describe('ContentService', () => {
  let contentRepo: Repository<Content>;
  let service: ContentService;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        ContentService,
        {
          provide: getRepositoryToken(Content),
          useValue: {
            find: jest.fn(),
            findOneBy: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
            update: jest.fn(),
            remove: jest.fn(),
          },
        },
      ],
    }).compile();

    service = moduleRef.get<ContentService>(ContentService);
    contentRepo = moduleRef.get<Repository<Content>>(
      getRepositoryToken(Content),
    );
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('find', async () => {
    const result: Content[] = [];
    jest.spyOn(contentRepo, 'find').mockResolvedValue(result);
    expect(await service.findAll()).toBe(result);
  });

  describe('存在しないIDの場合', () => {
    beforeEach(() => {
      jest.spyOn(contentRepo, 'findOneBy').mockResolvedValue(null);
    });

    it('findOne は null を返す', async () => {
      expect(await service.findOne(99999)).toBeNull();
    });

    it('update は null を返し、更新しない', async () => {
      expect(await service.update(99999, { title: 'x' })).toBeNull();
      expect(contentRepo.update).not.toHaveBeenCalled();
    });

    it('delete は null を返し、削除しない', async () => {
      expect(await service.delete(99999)).toBeNull();
      expect(contentRepo.remove).not.toHaveBeenCalled();
    });
  });
});
