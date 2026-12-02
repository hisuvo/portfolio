package config

import "os"

type Config struct {
	DNS  string
	PORT string
}

func LoadEnv() *Config {
	return &Config{
		DNS:  "http:\\dklfsalkdfjasd:er89",
		PORT: os.Getenv("PORT"),
	}
}