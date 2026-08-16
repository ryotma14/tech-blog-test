export type QiitaApiItem = {
  id: string;
  title: string;
  url: string;
  body: string;
  tags: QiitaTag[];
};

export type QiitaArticle = {
  id: string;
  title: string;
  url: string;
  image: string;
  tags: QiitaTag[];
};

export type QiitaTag = {
  name: string;
  versions: string[];
};

export type MicrocmsContent = {
  id: string;
  title: string;
  eyecatch: {
    url: string;
  };
  content: string;
};

export type MicrocmsResponse = {
  contents: MicrocmsContent[];
};
